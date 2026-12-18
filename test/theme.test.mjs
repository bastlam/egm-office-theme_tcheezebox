// Checks the Tcheezebox theme against EGM Office's sprites.js and kit.js, loaded as the panel does.
// EGM_OFFICE_MEDIA: the office/media folder of an EGM Office checkout (default: a sibling
// egm-vscode-copilot folder).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { runInNewContext } from 'node:vm';

const here = import.meta.dirname;
const media = process.env.EGM_OFFICE_MEDIA || join(here, '..', '..', 'egm-vscode-copilot', 'office', 'media');
const pkg = JSON.parse(readFileSync(join(here, '..', 'package.json'), 'utf8'));
const source = `${pkg.publisher}.${pkg.name}`;
const LENS = '#4f8fe8';

/** EGM Office's sprites and kit, then each declared theme file, as the panel loads them. */
function load() {
  const window = {};
  for (const file of [join(media, 'sprites.js'), join(media, 'themes', 'kit.js')]) runInNewContext(readFileSync(file, 'utf8'), { window });
  for (const theme of pkg.egmOffice.themes) {
    window.EGMThemeSource = source;
    runInNewContext(readFileSync(join(here, '..', theme.file), 'utf8'), { window });
  }
  window.EGMThemeSource = undefined;
  return window.EGMSprites;
}

/** The theme's key: « <extension id>/<id> » (EGM Office files themes of extensions so). */
const keyOf = (S, id) => (S.THEMES[`${source}/${id}`] ? `${source}/${id}` : id);

/** A canvas context recording the colours drawn and checking the alpha comes back to 1. */
function recorder() {
  const colours = new Set();
  const ctx = { globalAlpha: 1, set fillStyle(c) { colours.add(c); }, fillRect() {} };
  return { ctx, colours };
}

test('the declaration: contract 1, each theme a script of the extension with a label', () => {
  assert.equal(pkg.egmOffice.themesApi, 1);
  for (const theme of pkg.egmOffice.themes) {
    assert.match(theme.id, /^[a-z0-9][a-z0-9-]{0,39}$/);
    assert.match(theme.file, /^themes\/[a-z0-9-]+\.js$/);
    for (const lang of ['en', 'fr', 'es', 'de']) assert.ok(theme.label[lang], `${theme.id} label ${lang}`);
  }
  assert.equal(pkg.contributes, undefined, 'the extension sets nothing in VS Code (no configurationDefaults)');
});

for (const { id } of pkg.egmOffice.themes) {
  test(`${id}: every piece of decor drawn, colours of its own, alpha restored`, () => {
    const S = load();
    const key = keyOf(S, id);
    assert.ok(S.THEMES[key], `S.addTheme('${id}', …) called`);
    assert.equal(S.setTheme(key), key);
    const D = S.decor();
    const { ctx, colours } = recorder();
    D.floor(ctx, 320, 184, 40); D.wall(ctx, 320, 40, 0); D.wall(ctx, 320, 40, 0.5); D.wall(ctx, 320, 40, 1); D.aquarium(ctx, 140, 10, 1234);
    D.plant(ctx, 4, 42); D.door(ctx, 148, 174); D.chair(ctx, 48, 104); D.desk(ctx, 48, 104, LENS, true, 500);
    D.desk(ctx, 48, 104, LENS, false, 500); D.rug(ctx, 136, 52, 48, 26);
    D.lamp(ctx, 60, null, 0); D.lamp(ctx, 60, { color: '#b35fe0', strength: 1 }, 0);
    assert.equal(ctx.globalAlpha, 1);
    assert.match(D.night, /^#[0-9a-f]{6}$/);
    assert.ok(colours.size > 10);
  });

  test(`${id}: the characters dressed, the lens colour kept, the report read and unread`, () => {
    const S = load();
    const drawn = (theme) => {
      S.setTheme(theme);
      const { ctx, colours } = recorder();
      for (const dir of ['down', 'up', 'left', 'right']) {
        S.elephant(ctx, 40, 40, 'idle', 1000, { dir, moving: true });
        S.goldfish(ctx, 60, 40, LENS, dir, true, false, 1000, 1);
        S.dunce(ctx, 80, 40, dir, true, false, 1000);
        S.dunceFallen(ctx, 100, 40, dir, 1000);
      }
      for (const mode of ['typing', 'sleep', 'happy']) S.elephant(ctx, 40, 40, mode, 1000);
      S.goldfish(ctx, 60, 40, LENS, 'down', false, true, 1000, 0.5);
      S.dunce(ctx, 80, 40, 'down', false, true, 1000, true);
      assert.equal(ctx.globalAlpha, 1);
      return colours;
    };
    const classic = drawn('classic');
    const dressed = drawn(keyOf(S, id));
    assert.ok([...dressed].some((c) => !classic.has(c)), 'costumes add colours');
    assert.ok(dressed.has(LENS), 'the Goldfish keep their lens colour');
    const report = (read) => { const { ctx, colours } = recorder(); S.envelope(ctx, 10, 10, read, 0); return [...colours].sort().join(); };
    S.setTheme(keyOf(S, id));
    const unread = report(false);
    S.setTheme('classic');
    assert.notEqual(unread, report(false), 'a report of its own');
    S.setTheme(keyOf(S, id));
    assert.notEqual(report(true), unread, 'read, the report changes');
  });
}
