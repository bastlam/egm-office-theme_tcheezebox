// Screenshots of the vector rooms, drawn by dev/vector.html in a headless Chrome or Edge.
//   node tools/vector-shots.mjs [id] [--night] [--poses]
// By day: docs/vector/<id>.png (the README's pictures). --night and --poses: dev/shots/<id>-night.png
// and dev/shots/<id>-poses.png, for checking (not committed). EGM Office's media folder:
// EGM_OFFICE_MEDIA or ../egm-vscode-copilot/office/media (it must have the vector drawing).
// The browser: CHROME, else the usual places of Chrome and Edge.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const media = resolve(process.env.EGM_OFFICE_MEDIA ?? join(root, '..', 'egm-vscode-copilot', 'office', 'media'));
if (!existsSync(join(media, 'vector-sprites.js'))) throw new Error(`no vector-sprites.js in ${media}: set EGM_OFFICE_MEDIA to EGM Office's office/media`);

const browser = [
  process.env.CHROME,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((p) => p && existsSync(p));
if (!browser) throw new Error('no Chrome or Edge found: set CHROME');

const args = process.argv.slice(2);
const night = args.includes('--night');
const poses = args.includes('--poses');
const only = args.find((a) => !a.startsWith('--'));
const themes = pkg.egmOffice.themes.filter((t) => t.vector && (!only || t.id === only));
if (!themes.length) throw new Error(only ? `no vector room « ${only} » declared` : 'no vector room declared');

for (const theme of themes) {
  const dir = night || poses ? join(root, 'dev', 'shots') : join(root, 'docs', 'vector');
  mkdirSync(dir, { recursive: true });
  const file = join(dir, `${theme.id}${night ? '-night' : poses ? '-poses' : ''}.png`);
  const url = new URL(pathToFileURL(join(root, 'dev', 'vector.html')));
  url.searchParams.set('theme', theme.id);
  url.searchParams.set('media', pathToFileURL(media).href);
  if (night) url.searchParams.set('night', '1');
  if (poses) url.searchParams.set('poses', '1');
  const size = poses ? '960,600' : '960,552';
  const before = existsSync(file) ? statSync(file).mtimeMs : 0;
  const profile = mkdtempSync(join(tmpdir(), 'egm-vector-shot-')); // one per run: shots may run side by side
  execFileSync(browser, [
    '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--allow-file-access-from-files',
    `--user-data-dir=${profile}`, `--window-size=${size}`, '--virtual-time-budget=3000',
    `--screenshot=${file}`, url.href,
  ], { stdio: 'ignore' });
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
  if (!existsSync(file) || statSync(file).mtimeMs === before) throw new Error(`no screenshot for ${theme.id}`);
  console.log(file);
}
