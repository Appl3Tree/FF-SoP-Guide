import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import { SYNC_STATUS_LABELS } from '../../data/guideMeta';
import {
  MAX_IMPORT_BYTES,
  MAX_NOTES_LENGTH,
  parseBackupJson,
  sanitizeCompanionText,
  serializeBackupJson,
} from '../../lib/storage';
import type { GuideStateV2, SyncStatus } from '../../types/guide';

function humanizeBackupError(rawError: string): string {
  if (rawError.startsWith('This backup belongs to ')) {
    return 'This backup file is from a different guide. Choose a Stranger of Paradise backup file.';
  }
  if (rawError.startsWith('Backup file is empty')) {
    return 'This backup file is empty. Choose a saved backup file and try again.';
  }
  if (rawError.includes('safety limit')) {
    return 'This backup file is too large to load.';
  }
  if (rawError.startsWith('Unsupported backup')) {
    return 'This backup file uses an unsupported format and could not be loaded.';
  }
  return 'Invalid backup file. Choose a backup file saved from this guide.';
}

interface NotesViewProps {
  ownerUid: string | null;
  spoilerSafe: boolean;
  state: GuideStateV2;
  allowedIds: Set<string>;
  syncStatus: SyncStatus;
  onSetNotes: (text: string, expectedUid?: string | null) => void;
  onImportState: (next: GuideStateV2) => void;
  onResetProgress: () => void;
  onOpenAuth: () => void;
}

export function NotesView({
  ownerUid,
  spoilerSafe,
  state,
  allowedIds,
  syncStatus,
  onSetNotes,
  onImportState,
  onResetProgress,
  onOpenAuth,
}: NotesViewProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [statusMsg, setStatusMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [draftNotes, setDraftNotes] = useState(state.notes);
  const draftRef = useRef(draftNotes);
  draftRef.current = draftNotes;
  const savedRef = useRef(state.notes);
  savedRef.current = state.notes;
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    draftRef.current = state.notes;
    setDraftNotes(state.notes);
  }, [state.notes]);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      if (draftRef.current !== savedRef.current) onSetNotes(draftRef.current, ownerUid);
    };
  }, [onSetNotes, ownerUid]);

  const handleChange = (val: string) => {
    const clean = sanitizeCompanionText(val);
    setDraftNotes(clean);
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      onSetNotes(clean, ownerUid);
    }, 250);
  };

  const handleBlur = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (draftRef.current !== savedRef.current) onSetNotes(draftRef.current, ownerUid);
  };

  const handleExport = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    const freshNotes = sanitizeCompanionText(draftRef.current);
    if (freshNotes !== state.notes) onSetNotes(freshNotes, ownerUid);
    const json = serializeBackupJson({ ...state, notes: freshNotes });
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ff-sop-guide-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setStatusMsg({ kind: 'ok', text: 'Backup file download started.' });
  };

  const handleImport = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (file.size > MAX_IMPORT_BYTES) {
      setStatusMsg({ kind: 'err', text: 'This backup file is too large to load.' });
      return;
    }
    try {
      const res = parseBackupJson(await file.text(), allowedIds);
      if (!res.ok) {
        setStatusMsg({ kind: 'err', text: humanizeBackupError(res.error) });
        return;
      }
      onImportState(res.state);
      setStatusMsg({
        kind: 'ok',
        text: `Loaded ${Object.keys(res.state.checked).length} checked items and notes from your backup file.`,
      });
    } catch {
      setStatusMsg({ kind: 'err', text: 'Could not read the selected file. Try choosing your backup file again.' });
    }
  };

  return (
    <div className="grid gap-5 lg:grid-cols-3">
      <section className="sop-card min-w-0 rounded-2xl p-5 lg:col-span-2">
        <div className="flex items-center justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-widest text-[var(--accent-chaos)]">
              Personal Build &amp; Rift Scratchpad
            </p>
            <h1 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Chaos Log &amp; Affinity Loadouts
            </h1>
          </div>
          <span className="font-mono text-xs text-[var(--ink-muted)]">
            {draftNotes.length} / {MAX_NOTES_LENGTH}
          </span>
        </div>
        <p className="mt-1 text-xs text-[var(--ink-secondary)]">
          Track your two-job loadouts, Affinity percentages, or remaining Purple Orbs. Saved
          automatically on this device, and synced to your cloud account when signed in.
        </p>
        <textarea
          value={draftNotes}
          onChange={(e) => handleChange(e.target.value)}
          onBlur={handleBlur}
          rows={14}
          maxLength={MAX_NOTES_LENGTH}
          placeholder={
            spoilerSafe
              ? 'Example:\n- Active Jobs: Swordsman (Greatsword) + Mage (Water/Fire)\n- Purple Orbs left: Refrin Wetlands, Crystal Mirage\n- Build goal: Knight 400% + Paladin 400%'
              : 'Example:\n- Active Jobs: Swordsman (Greatsword) + Mage (Water/Fire)\n- Purple Orbs left: Refrin Wetlands, Crystal Mirage\n- Endgame goal: Dark Knight 400% + Berserker 250% + Cyclic Warrior 600%'
          }
          aria-label="Personal Chaos Log notes"
          className="sop-input mt-3 w-full rounded-xl p-3.5 font-mono text-xs leading-relaxed"
        />
      </section>

      <section className="min-w-0 space-y-4">
        <div className="sop-card rounded-2xl p-5">
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Cloud Sync &amp; Backup File
          </h2>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Sync status: <strong>{SYNC_STATUS_LABELS[syncStatus]}</strong>
          </p>
          <div className="mt-4 space-y-2.5">
            <button type="button" onClick={onOpenAuth} className="btn-primary w-full rounded-xl px-4 py-2.5 text-xs font-semibold">
              Manage Cloud Account
            </button>
            <button type="button" onClick={handleExport} className="btn-secondary w-full rounded-xl px-4 py-2.5 text-xs font-semibold">
              Save Backup File
            </button>
            <input ref={fileInputRef} type="file" accept="application/json,.json" onChange={(e) => void handleImport(e)} className="hidden" />
            <button type="button" onClick={() => fileInputRef.current?.click()} className="btn-secondary w-full rounded-xl px-4 py-2.5 text-xs font-semibold">
              Load Backup File
            </button>
          </div>
          {statusMsg && (
            <p
              role={statusMsg.kind === 'err' ? 'alert' : 'status'}
              className={`mt-3 rounded-lg px-3 py-2 text-xs ${
                statusMsg.kind === 'err'
                  ? 'sop-callout-chaos text-[var(--accent-chaos)]'
                  : 'sop-callout-emerald text-[var(--accent-emerald)]'
              }`}
            >
              {statusMsg.text}
            </p>
          )}
        </div>

        <div className="sop-card rounded-2xl p-5">
          <h2 className="font-display text-base font-bold text-[var(--accent-chaos)]">
            Reset Progress on This Device
          </h2>
          <p className="mt-1 text-xs text-[var(--ink-secondary)]">
            Clears all checked items and Chaos Log notes (and syncs that reset if signed in) while
            keeping your theme and edition settings.
          </p>
          {!confirmReset ? (
            <button type="button" onClick={() => setConfirmReset(true)} className="sop-btn-danger-soft mt-3 w-full rounded-xl px-4 py-2 text-xs font-semibold">
              Reset Checklist Progress…
            </button>
          ) : (
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={() => {
                  onResetProgress();
                  setConfirmReset(false);
                  setStatusMsg({ kind: 'ok', text: 'Checklist progress cleared.' });
                }}
                className="sop-btn-danger-solid flex-1 rounded-xl px-3 py-2 text-xs font-bold"
              >
                Confirm Reset
              </button>
              <button type="button" onClick={() => setConfirmReset(false)} className="btn-secondary flex-1 rounded-xl px-3 py-2 text-xs font-semibold">
                Cancel
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
