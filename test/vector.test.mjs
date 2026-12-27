// Checks the vector room (themes/vector/tcheezebox.js) against EGM Office's vector-sprites.js, as its own
// engine/vector.test.ts checks its offices: each room is filed under the extension id, draws every
// piece and every character in every pose with finite numbers, and restores the canvas state.
// EGM Office's media folder: EGM_OFFICE_MEDIA, or a checkout next to this repository.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { runInNewContext } from 'node:vm';

const root = resolve(import.meta.dirname, '..');
const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
const source = `${pkg.publisher}.${pkg.name}`;
const media = process.env.EGM_OFFICE_MEDIA ?? resolve(root, '..', 'egm-vscode-copilot', 'office', 'media');
const declared = pkg.egmOffice.themes;
const LENS = '#4f8fe8';

/** A canvas context that counts what is drawn, records the colours, and checks every number. */
function stub() {
  const colours = new Set();
  let calls = 0;
  const state = { globalAlpha: 1, globalCompositeOperation: 'source-over', depth: 0 };
  const saved = []; // what save() keeps and restore() gives back, as on a real canvas
  const gradient = () => ({ addColorStop(_, colour) { colours.add(colour); } });
  const ctx = new Proxy(state, {
    get(target, key) {
      if (key in target) return target[key];
      if (key === 'save') return () => { target.depth += 1; saved.push([target.globalAlpha, target.globalCompositeOperation]); };
      if (key === 'restore') return () => { target.depth -= 1; if (saved.length) [target.globalAlpha, target.globalCompositeOperation] = saved.pop(); };
      if (String(key).startsWith('create')) return (...args) => { for (const a of args) if (typeof a === 'number') assert.ok(Number.isFinite(a), `${String(key)}(${args})`); return gradient(); };
      return (...args) => {
        calls += 1;
        for (const a of args) if (typeof a === 'number') assert.ok(Number.isFinite(a), `${String(key)}(${args.join(', ')})`);
      };
    },
    set(target, key, value) {
      if ((key === 'fillStyle' || key === 'strokeStyle') && typeof value === 'string') colours.add(value);
      if (typeof value === 'number') assert.ok(Number.isFinite(value), `${String(key)} = ${value}`);
      target[key] = value;
      return true;
    },
  });
  return { ctx, colours, state, calls: () => calls };
}

/** Loads EGM Office's sprites, then this theme's pixel and vector rooms as the panel does. */
function load() {
  const window = {};
  const sandbox = { window, Math, Path2D: class { constructor(d) { assert.doesNotMatch(String(d), /NaN|undefined|Infinity/); } } };
  const run = (file) => runInNewContext(readFileSync(file, 'utf8'), sandbox);
  for (const file of ['sprites.js', join('themes', 'kit.js')]) run(join(media, file));
  window.EGMThemeSource = source;
  for (const theme of declared) run(join(root, theme.file));
  window.EGMThemeSource = undefined;
  run(join(media, 'vector-sprites.js'));
  window.EGMThemeSource = source;
  for (const theme of declared) if (theme.vector) run(join(root, theme.vector));
  window.EGMThemeSource = undefined;
  return { S: window.EGMSprites, V: window.EGMVectorSprites };
}

test('EGM Office media folder has the vector drawing', () => {
  assert.ok(existsSync(join(media, 'vector-sprites.js')), `set EGM_OFFICE_MEDIA (looked in ${media})`);
});

test('every theme declares its vector room, a script of this extension', () => {
  for (const theme of declared) {
    assert.equal(theme.vector, `themes/vector/${theme.id}.js`, theme.id);
    assert.ok(existsSync(join(root, theme.vector)), theme.vector);
  }
});

test('each vector room is filed under the extension id and draws every piece', () => {
  const { S, V } = load();
  for (const { id } of declared) {
    const name = `${source}/${id}`;
    const D = V.THEMES[name];
    assert.ok(D, `${id}: themes/vector/${id}.js calls V.addTheme('${id}', …)`);
    assert.equal(V.THEMES[id], undefined, `${id}: filed under the extension id only`);
    S.setTheme(name);
    for (const key of ['floor', 'wall', 'rug', 'aquarium', 'lamp', 'plant', 'chair', 'desk', 'envelope']) {
      assert.notEqual(D[key], V.THEMES.classic[key], `${id}: draws its own ${key}`);
    }
    assert.ok(Array.isArray(D.lamps) && D.lamps.length > 0 && D.lamps.every(Number.isFinite), `${id}: lamps`);
    assert.match(D.glow, /^\d{1,3},\d{1,3},\d{1,3}$/, `${id}: glow`);
    const { ctx, colours, state, calls } = stub();
    D.floor(ctx, 320, 184, 40); D.wall(ctx, 320, 40, false); D.wall(ctx, 320, 40, true); D.sun?.(ctx);
    D.rug(ctx, 136, 52, 48, 26);
    for (const t of [0, 1234, 2400, 9999]) D.aquarium(ctx, 140, 10, t);
    for (const x of D.lamps) for (const t of [0, 777]) { D.lamp(ctx, x, null, t); D.lamp(ctx, x, { color: '#b35fe0', strength: 1 }, t); }
    for (const [x, y] of [[4, 42], [302, 42], [4, 162], [302, 162]]) D.plant(ctx, x, y, 700);
    D.chair(ctx, 48, 104);
    for (const lit of [true, false]) D.desk(ctx, 48, 104, LENS, lit, 500);
    for (const read of [false, true]) D.envelope(ctx, 33, 103, read, 800);
    assert.equal(state.globalAlpha, 1, `${id}: globalAlpha restored`);
    assert.equal(state.globalCompositeOperation, 'source-over', `${id}: composite restored`);
    assert.equal(state.depth, 0, `${id}: every save() has its restore()`);
    assert.ok(colours.has(LENS) || [...colours].some((c) => /4f8fe8/i.test(c)), `${id}: the desk shows the lens colour`);
    assert.ok(colours.size > 12, `${id}: ${colours.size} colours`);
    assert.ok(calls() > 100, id);
  }
});

test('each vector room dresses the three characters, in every pose', () => {
  const { S, V } = load();
  for (const { id } of declared) {
    const name = `${source}/${id}`;
    const D = V.THEMES[name];
    S.setTheme(name);
    const wear = D.wear ?? {};
    assert.ok(wear.goldfish?.over, `${id}: wear.goldfish.over`);
    assert.ok(wear.elephant?.body, `${id}: wear.elephant.body`);
    assert.ok(wear.dunce && (wear.dunce.body || wear.dunce.cap || wear.dunce.draw), `${id}: wear.dunce`);
    assert.equal(!!wear.dunce.draw, !!wear.dunce.drawFallen, `${id}: Willy replaced standing and fallen, or neither`);
    const { ctx, state } = stub();
    for (const t of [0, 450, 2400]) {
      for (const dir of ['down', 'up', 'left', 'right']) {
        V.goldfish(ctx, 50, 80, LENS, dir, true, false, t, 1);
        V.elephant(ctx, 160, 80, 'happy', t, { dir, moving: true });
        V.dunce(ctx, 30, 92, dir, true, false, t);
        V.dunce(ctx, 30, 92, dir, false, false, t, { carrying: true });
        V.dunceFallen(ctx, 236, 76, dir, t);
      }
      V.goldfish(ctx, 48, 102, LENS, 'down', false, true, t, 1);
      V.goldfish(ctx, 48, 102, LENS, 'down', false, false, t, 0.5);
      for (const mode of ['typing', 'happy', 'sleep', 'upset', 'waiting']) V.elephant(ctx, 157, 49, mode, t);
      V.dunce(ctx, 48, 102, 'down', false, true, t, { asleep: true });
      V.dunce(ctx, 30, 92, 'down', false, false, t, { angry: true });
      V.dunce(ctx, 30, 90, 'down', false, false, t, { party: true });
    }
    assert.equal(state.globalAlpha, 1, `${id}: globalAlpha restored`);
    assert.equal(state.depth, 0, `${id}: every save() has its restore()`);
  }
});
