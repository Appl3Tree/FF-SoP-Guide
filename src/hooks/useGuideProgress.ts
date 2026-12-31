import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { User } from 'firebase/auth';
import {
  fetchCloudState,
  isFirebaseConfigured,
  saveCloudState,
  subscribeAuth,
} from '../lib/firebase';
import {
  applyThemeToDom,
  createDefaultState,
  loadCompanionState,
  loadLocalState,
  sanitizeCompanionText,
  sanitizeGuideState,
  saveCompanionState,
  saveLocalState,
} from '../lib/storage';
import {
  buildSyncConflict,
  hasMeaningfulProgress,
  mergeStates,
  statesDiffer,
} from '../lib/syncEngine';
import { ALL_TRACKABLE_IDS } from '../data/trackables';
import type {
  ArcId,
  CompanionState,
  EditionMode,
  GuideMode,
  GuideStateV2,
  NavTabId,
  SyncConflict,
  SyncStatus,
} from '../types/guide';

const ALLOWED_IDS = new Set(ALL_TRACKABLE_IDS);

export function useGuideProgress() {
  const [user, setUser] = useState<User | null>(null);
  const [state, setState] = useState<GuideStateV2>(() => loadLocalState(null, ALLOWED_IDS));
  const [companion, setCompanion] = useState<CompanionState>(() => loadCompanionState());
  const [syncStatus, setSyncStatus] = useState<SyncStatus>(
    isFirebaseConfigured ? 'idle' : 'local-only',
  );
  const [syncError, setSyncError] = useState<string | null>(null);
  const [conflict, setConflict] = useState<SyncConflict | null>(null);

  const stateRef = useRef(state);
  stateRef.current = state;
  const userRef = useRef<User | null>(user);
  userRef.current = user;
  const authSeqRef = useRef(0);
  const syncTimerRef = useRef<number | null>(null);
  const syncBlockedRef = useRef(false);

  useEffect(() => {
    applyThemeToDom(state.preferences.theme);
  }, [state.preferences.theme]);

  useEffect(() => {
    saveCompanionState(companion);
  }, [companion]);

  const scheduleCloudPush = useCallback((nextState: GuideStateV2, activeUser: User | null) => {
    if (!isFirebaseConfigured || !activeUser || syncBlockedRef.current) return;
    if (syncTimerRef.current !== null) window.clearTimeout(syncTimerRef.current);
    const pushSeq = authSeqRef.current;
    setSyncStatus('syncing');
    syncTimerRef.current = window.setTimeout(async () => {
      syncTimerRef.current = null;
      if (
        syncBlockedRef.current ||
        authSeqRef.current !== pushSeq ||
        userRef.current?.uid !== activeUser.uid
      ) {
        return;
      }
      try {
        await saveCloudState(activeUser.uid, nextState);
        if (authSeqRef.current !== pushSeq) return;
        setSyncStatus('synced');
        setSyncError(null);
      } catch {
        if (authSeqRef.current !== pushSeq) return;
        setSyncStatus('error');
        setSyncError('Cloud sync paused — your progress is still saved on this device.');
      }
    }, 650);
  }, []);

  const commitState = useCallback(
    (updater: (prev: GuideStateV2) => GuideStateV2) => {
      const updated = updater(stateRef.current);
      if (updated === stateRef.current) return;
      const next: GuideStateV2 = {
        ...updated,
        schemaVersion: 2,
        updatedAt: Date.now(),
      };
      stateRef.current = next;
      setState(next);
      saveLocalState(next, userRef.current?.uid ?? null);
      scheduleCloudPush(next, userRef.current);
    },
    [scheduleCloudPush],
  );

  useEffect(() => {
    if (!isFirebaseConfigured) {
      setSyncStatus('local-only');
      return;
    }

    let cancelled = false;
    const unsubscribe = subscribeAuth(async (nextUser) => {
      if (cancelled) return;
      const mySeq = ++authSeqRef.current;
      if (syncTimerRef.current !== null) {
        window.clearTimeout(syncTimerRef.current);
        syncTimerRef.current = null;
      }
      setUser(nextUser);
      userRef.current = nextUser;
      setConflict(null);
      setSyncError(null);

      if (!nextUser) {
        syncBlockedRef.current = false;
        setSyncStatus('idle');
        const guestState = loadLocalState(null, ALLOWED_IDS);
        stateRef.current = guestState;
        setState(guestState);
        return;
      }

      syncBlockedRef.current = true;
      const guestLocal = loadLocalState(null, ALLOWED_IDS);
      const userLocal = loadLocalState(nextUser.uid, ALLOWED_IDS);
      const baseLocal =
        hasMeaningfulProgress(userLocal) || userLocal.updatedAt > 0 ? userLocal : guestLocal;
      stateRef.current = baseLocal;
      setState(baseLocal);

      setSyncStatus('syncing');
      let rawCloud: Record<string, unknown> | null = null;
      try {
        rawCloud = await fetchCloudState(nextUser.uid);
      } catch {
        if (!cancelled && authSeqRef.current === mySeq) {
          syncBlockedRef.current = true;
          setSyncStatus('error');
          setSyncError('Could not reach your cloud save — your progress is still saved on this device.');
        }
        return;
      }
      if (cancelled || authSeqRef.current !== mySeq) return;

      const latestLocal = stateRef.current;
      const cloudState = rawCloud ? sanitizeGuideState(rawCloud, ALLOWED_IDS) : null;
      if (!cloudState) {
        syncBlockedRef.current = false;
        saveLocalState(latestLocal, nextUser.uid);
        if (hasMeaningfulProgress(latestLocal)) {
          try {
            await saveCloudState(nextUser.uid, latestLocal);
          } catch {
            if (!cancelled && authSeqRef.current === mySeq) {
              setSyncStatus('error');
              setSyncError('Saved on this device; cloud sync will try again on your next change.');
            }
            return;
          }
        }
        if (!cancelled && authSeqRef.current === mySeq) setSyncStatus('synced');
        return;
      }

      if (!hasMeaningfulProgress(latestLocal)) {
        syncBlockedRef.current = false;
        saveLocalState(cloudState, nextUser.uid);
        stateRef.current = cloudState;
        setState(cloudState);
        setSyncStatus('synced');
        return;
      }

      if (statesDiffer(latestLocal, cloudState)) {
        syncBlockedRef.current = true;
        if (syncTimerRef.current !== null) {
          window.clearTimeout(syncTimerRef.current);
          syncTimerRef.current = null;
        }
        setConflict(buildSyncConflict(latestLocal, cloudState));
        setSyncStatus('conflict');
        return;
      }

      syncBlockedRef.current = false;
      saveLocalState(cloudState, nextUser.uid);
      stateRef.current = cloudState;
      setState(cloudState);
      setSyncStatus('synced');
    });

    return () => {
      cancelled = true;
      unsubscribe();
      if (syncTimerRef.current !== null) window.clearTimeout(syncTimerRef.current);
    };
  }, []);

  const resolveConflict = useCallback(
    async (choice: 'local' | 'cloud' | 'merge') => {
      if (!conflict) return;
      const activeUser = userRef.current;
      const resolved =
        choice === 'local'
          ? { ...conflict.localState, updatedAt: Date.now() }
          : choice === 'cloud'
            ? { ...conflict.cloudState }
            : mergeStates(conflict.localState, conflict.cloudState);

      syncBlockedRef.current = false;
      setConflict(null);
      saveLocalState(resolved, activeUser?.uid ?? null);
      stateRef.current = resolved;
      setState(resolved);

      if (activeUser) {
        const resolveSeq = authSeqRef.current;
        setSyncStatus('syncing');
        try {
          await saveCloudState(activeUser.uid, resolved);
          if (authSeqRef.current !== resolveSeq || userRef.current?.uid !== activeUser.uid) return;
          setSyncStatus('synced');
          setSyncError(null);
        } catch {
          if (authSeqRef.current !== resolveSeq || userRef.current?.uid !== activeUser.uid) return;
          setSyncStatus('error');
          setSyncError('Saved on this device; cloud sync will try again on your next change.');
        }
      }
    },
    [conflict],
  );

  const toggleItem = useCallback(
    (id: string) => {
      if (!ALLOWED_IDS.has(id)) return;
      commitState((prev) => {
        const nextChecked = { ...prev.checked };
        if (nextChecked[id]) delete nextChecked[id];
        else nextChecked[id] = true;
        return { ...prev, checked: nextChecked };
      });
    },
    [commitState],
  );

  const toggleTheme = useCallback(() => {
    commitState((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        theme: prev.preferences.theme === 'dark' ? 'light' : 'dark',
      },
    }));
  }, [commitState]);

  const setEditionMode = useCallback(
    (editionMode: EditionMode) => {
      commitState((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, editionMode },
      }));
    },
    [commitState],
  );

  const setGuideMode = useCallback(
    (guideMode: GuideMode) => {
      commitState((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, guideMode },
      }));
    },
    [commitState],
  );

  const setSpoilerSafe = useCallback(
    (spoilerSafe: boolean) => {
      commitState((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, spoilerSafe },
      }));
    },
    [commitState],
  );

  const setNotes = useCallback(
    (rawNotes: string, expectedUid?: string | null) => {
      if (expectedUid !== undefined && (userRef.current?.uid ?? null) !== expectedUid) return;
      const clean = sanitizeCompanionText(rawNotes);
      commitState((prev) => (prev.notes === clean ? prev : { ...prev, notes: clean }));
    },
    [commitState],
  );

  const setLastVisitedStop = useCallback(
    (stopId: string) => {
      if (!ALLOWED_IDS.has(stopId)) return;
      commitState((prev) =>
        prev.lastVisitedStopId === stopId ? prev : { ...prev, lastVisitedStopId: stopId },
      );
    },
    [commitState],
  );

  const replaceState = useCallback(
    (next: GuideStateV2) => {
      commitState(() => next);
    },
    [commitState],
  );

  const resetProgress = useCallback(() => {
    commitState((prev) => ({
      ...createDefaultState(),
      preferences: prev.preferences,
    }));
  }, [commitState]);

  const setActiveTab = useCallback((activeTab: NavTabId) => {
    setCompanion((prev) => ({ ...prev, activeTab }));
  }, []);

  const setActiveArcFilter = useCallback((activeArcFilter: ArcId | 'all') => {
    setCompanion((prev) => ({ ...prev, activeArcFilter }));
  }, []);

  const setShowOnlyOrbsAndDlc = useCallback((showOnlyOrbsAndDlc: boolean) => {
    setCompanion((prev) => ({ ...prev, showOnlyOrbsAndDlc }));
  }, []);

  return useMemo(
    () => ({
      user,
      state,
      companion,
      syncStatus,
      syncError,
      conflict,
      allowedIds: ALLOWED_IDS,
      toggleItem,
      toggleTheme,
      setEditionMode,
      setGuideMode,
      setSpoilerSafe,
      setNotes,
      setLastVisitedStop,
      replaceState,
      resetProgress,
      resolveConflict,
      setActiveTab,
      setActiveArcFilter,
      setShowOnlyOrbsAndDlc,
    }),
    [
      user,
      state,
      companion,
      syncStatus,
      syncError,
      conflict,
      toggleItem,
      toggleTheme,
      setEditionMode,
      setGuideMode,
      setSpoilerSafe,
      setNotes,
      setLastVisitedStop,
      replaceState,
      resetProgress,
      resolveConflict,
      setActiveTab,
      setActiveArcFilter,
      setShowOnlyOrbsAndDlc,
    ],
  );
}
