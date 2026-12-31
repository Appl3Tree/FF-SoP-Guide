import fs from 'node:fs';
import path from 'node:path';

const distDir = path.resolve(process.cwd(), 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');
const fallbackHtmlPath = path.join(distDir, '404.html');

if (!fs.existsSync(indexHtmlPath)) {
  console.error('[postbuild] dist/index.html not found.');
  process.exit(1);
}

const html = fs.readFileSync(indexHtmlPath, 'utf8');
const cspMatch = html.match(/<meta\s+http-equiv="Content-Security-Policy"\s+content="([^"]+)"/i);
const csp = cspMatch ? cspMatch[1] : '';
if (
  !csp ||
  csp.includes('__CSP__') ||
  csp.includes("'unsafe-inline'") ||
  csp.includes("'unsafe-eval'") ||
  csp.includes('*.firebaseapp.com') ||
  csp.includes('*.web.app') ||
  !csp.includes("default-src 'self'") ||
  !csp.includes("script-src 'self'") ||
  !csp.includes("style-src 'self'") ||
  !csp.includes("font-src 'self'") ||
  !csp.includes("object-src 'none'") ||
  !csp.includes("base-uri 'self'") ||
  !csp.includes("form-action 'self'")
) {
  console.error('[postbuild] Strict CSP invariant failed in dist/index.html.');
  process.exit(1);
}

fs.copyFileSync(indexHtmlPath, fallbackHtmlPath);
console.log('[postbuild] PASS — dist/404.html generated and strict CSP/font invariants verified.');
