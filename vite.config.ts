import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const VALID_AUTH_DOMAIN_RE = /^[a-z0-9-]+(\.[a-z0-9-]+)+$/i;

function buildCsp(isServe: boolean, rawAuthDomain: string): string {
  const trimmed = rawAuthDomain.trim();
  if (trimmed && !VALID_AUTH_DOMAIN_RE.test(trimmed)) {
    throw new Error(`Invalid VITE_FIREBASE_AUTH_DOMAIN for CSP frame-src: "${trimmed}"`);
  }
  const hasFirebase = Boolean(trimmed);
  const firebaseFrameOrigin = hasFirebase ? `https://${trimmed}` : '';
  const scriptSrcProd = hasFirebase ? "script-src 'self' https://apis.google.com" : "script-src 'self'";
  const connectSrcProd = hasFirebase
    ? "connect-src 'self' https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://apis.google.com"
    : "connect-src 'self'";
  const frameSrcProd = hasFirebase
    ? `frame-src https://accounts.google.com ${firebaseFrameOrigin}`
    : "frame-src 'none'";

  if (isServe) {
    return [
      "default-src 'self'",
      hasFirebase
        ? "script-src 'self' 'unsafe-inline' https://apis.google.com"
        : "script-src 'self' 'unsafe-inline'",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data:",
      "font-src 'self'",
      hasFirebase
        ? "connect-src 'self' ws: wss: https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://apis.google.com"
        : "connect-src 'self' ws: wss:",
      frameSrcProd,
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; ');
  }

  return [
    "default-src 'self'",
    scriptSrcProd,
    "style-src 'self'",
    "img-src 'self' data:",
    "font-src 'self'",
    connectSrcProd,
    frameSrcProd,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
  ].join('; ');
}

function cspPlugin(): Plugin {
  let activeCsp = buildCsp(false, '');
  return {
    name: 'ffsop-strict-csp',
    configResolved(config) {
      const envDomain =
        (config.env?.VITE_FIREBASE_AUTH_DOMAIN as string | undefined) ??
        process.env.VITE_FIREBASE_AUTH_DOMAIN ??
        '';
      activeCsp = buildCsp(config.command === 'serve', envDomain);
    },
    transformIndexHtml(html) {
      return html.replace('__CSP__', activeCsp);
    },
  };
}

export default defineConfig({
  base: '/FF-SoP-Guide/',
  plugins: [react(), cspPlugin()],
  build: {
    assetsInlineLimit: 0,
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter(
          (d) =>
            !d.includes('firebase') &&
            !d.includes('jobs-data') &&
            !d.includes('endgame-data') &&
            !d.includes('achievements-data') &&
            !d.includes('encyclopedia-reference'),
        ),
    },
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules/firebase') || id.includes('@firebase/')) return 'firebase';
          if (id.includes('node_modules/react')) return 'vendor';
          if (id.includes('src/data/jobsData')) return 'jobs-data';
          if (id.includes('src/data/endgameData')) return 'endgame-data';
          if (id.includes('src/data/achievementsData')) return 'achievements-data';
          if (id.includes('src/data/encyclopediaData')) return 'encyclopedia-reference';
          return undefined;
        },
      },
    },
  },
});
