// EGM Office room theme « tcheezebox » (themes/tcheezebox.js) drawn with smooth vector shapes: a photobooth
// party. Loaded by EGM Office after vector-sprites.js, with the renderer « vector ».
(function () {
  'use strict';
  const V = window.EGMVectorSprites;
  const { oval, box, shape, line, at, down, soft, shadow } = V;
  const TAU = Math.PI * 2;
  const T = {
    navy: '#0f1223', navy2: '#24395c', navyLight: '#3d5c8e', ink: '#1d1d1f', white: '#ffffff', mist: '#e6eaf2',
    yellow: '#f0d688', yellowDark: '#bfa060', pink: '#e07aa3', pinkLight: '#f9b6cd', orange: '#ecb67c', blue: '#4a7fc0', blueLight: '#93b9e8',
    red: '#b34a61', redDark: '#8a374a', gold: '#d2b46e', goldLight: '#f0dba6', goldDark: '#9a7d42',
    black: '#17181d', grey: '#3f434f', greyLight: '#6b7080', wood: '#cf9f3c', woodDark: '#96702a', paper: '#fbfaf5',
  };
  /** The same « random » number for the same place, 0..999. */
  const pick = (a, b) => Math.abs(Math.imul(a * 73 + b * 151 + 17, 2654435761) >> 7) % 1000;
  /** Fills a rounded rectangle with a vertical gradient. */
  function fade(c, x, y, w, h, r, top, bottom) { c.fillStyle = down(c, y, y + h, top, bottom); c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
  const rgb = (color) => [1, 3, 5].map((i) => parseInt(color.slice(i, i + 2), 16)).join(',');

  // ------------------------------------------------------------------------- the logo, the lettering

  /** The lightning bolt, 7 x 10 around (0, 0). */
  const BOLT = 'M2.6 -5L-3.4 .9H-.5L-2.6 5L3.4 -1.2H.5z';
  const bolt = (c, x, y, scale, color, turn = 0) => at(c, x, y, () => shape(c, BOLT, color), { scale, turn });
  // Capitals 10 high: [width, path].
  const LETTERS = {
    T: [6.6, 'M0 0H6.6M3.3 0V10'], C: [6, 'M6.2 2.2Q5.3 0 3.2 0Q0 0 0 5Q0 10 3.2 10Q5.3 10 6.2 7.8'], H: [6, 'M0 0V10M6 0V10M0 5H6'],
    E: [5.4, 'M5.4 0H0V10H5.4M0 5H4.8'], Z: [6, 'M0 0H6L0 10H6'], B: [6, 'M0 5H3.2Q6 5 6 7.5Q6 10 3.2 10H0V0H3Q5.6 0 5.6 2.5Q5.6 5 3 5'],
    O: [6.8, 'M3.4 0Q0 0 0 5Q0 10 3.4 10Q6.8 10 6.8 5Q6.8 0 3.4 0z'], X: [6.2, 'M0 0L6.2 10M6.2 0L0 10'],
    S: [6, 'M5.8 2.2Q5 0 3 0Q.2 0 .2 2.5Q.2 4.4 3 5Q6 5.6 6 7.6Q6 10 3 10Q.4 10 0 7.6'], M: [7.6, 'M0 10V0L3.8 6.4L7.6 0V10'], I: [0, 'M0 0V10'], L: [5, 'M0 0V10H5'],
  };
  /** `text`, `tall` high, its top left corner at (x, y). `pen` in tenths of its height. */
  function write(c, text, x, y, tall, pen, color, { gap = 4, cap = 'round', join = 'round' } = {}) {
    c.save();
    c.translate(x, y); c.scale(tall / 10, tall / 10);
    c.strokeStyle = color; c.lineWidth = pen; c.lineCap = cap; c.lineJoin = join;
    for (const ch of text) { c.stroke(new Path2D(LETTERS[ch][1])); c.translate(LETTERS[ch][0] + gap, 0); }
    c.restore();
  }

  // How far the ink of a bold letter reaches out of its width on the left and right: even gaps in the logo.
  const REACH = { T: [-0.4, -0.4], C: [1.25, 0.2], H: [1.25, 1.25], E: [1.25, 0], Z: [0.2, 0.2], B: [1.25, 1.25], O: [1, 1], X: [0.9, 0.9] };
  /** TCHEEZEBOX in bold geometric capitals, `tall` high. */
  function name(c, x, y, tall, color) {
    let cx = x;
    for (const ch of 'TCHEEZEBOX') {
      const [left, right] = REACH[ch];
      cx += (left * tall) / 10;
      write(c, ch, cx, y, tall, 2.5, color, { cap: 'butt', join: 'miter' });
      cx += ((LETTERS[ch][0] + right + 2.1) * tall) / 10;
    }
  }

  /** A guest's portrait in the frame (0, 0, w, h): a backdrop, hair, a smile, party things. */
  function portrait(c, w, h, n, back) {
    c.save();
    c.beginPath(); c.rect(0, 0, w, h); c.clip();
    c.fillStyle = back; c.fillRect(0, 0, w, h);
    const s = h / 8;
    c.translate(w / 2 + ((n % 3) - 1) * 0.3 * s, h * 0.56); c.scale(s, s);
    const skin = ['#f3cda8', '#c98f63', '#f0bf97', '#8f5d3e'][n % 4]; const hair = ['#3a2a22', '#a8652f', '#1f1b22', '#d9a441', '#6b3a2a'][n % 5];
    oval(c, 0, 5, 4, 2.9, [T.pink, T.yellow, T.blue, '#5fae8c', T.orange][(n * 3) % 5]);
    if (n % 2) box(c, -2.7, -2.4, 5.4, 5.6, 2.4, hair);
    oval(c, 0, -1, 2.4, 2.3, hair); oval(c, 0, 0, 2, 2.2, skin);
    shape(c, 'M-2.1 -.4Q-1.8 -2.4 .4 -2.3Q2 -2.2 2.1 -.4Q.8 -1.6 -2.1 -.4z', hair);
    if (n % 3 === 0) { for (const k of [-1, 1]) box(c, k * 0.95 - 0.75, -0.5, 1.5, 1, 0.4, T.ink); line(c, 'M-.4 0h.8', T.ink, 0.3); } else for (const k of [-1, 1]) oval(c, k * 0.8, 0, 0.26, 0.32, T.ink);
    shape(c, 'M-.9 .9H.9Q.6 1.8 0 1.8Q-.6 1.8 -.9 .9z', '#ffffff');
    if (n % 4 === 1) { shape(c, 'M-1.5 -2.6L.1 -5.2L1.4 -2.7z', T.pink); oval(c, 0.1, -5.1, 0.4, 0.4, T.yellow); }
    if (n % 4 === 2) shape(c, 'M-2 -2.4L-2.2 -4.6L-1 -3.4L0 -4.9L1 -3.4L2.2 -4.6L2 -2.4z', T.yellow);
    c.restore();
  }

  // ------------------------------------------------------------------------------------- the room

  /** Navy carpet strewn with faint confetti; the red carpet runs down to the entrance. */
  function floor(c, w, h, top) {
    c.fillStyle = down(c, top, h, '#33406a', '#28325a'); c.fillRect(0, top, w, h - top);
    for (let i = 0; i < 230; i += 1) {
      const x = pick(i, 3) * 0.32; const y = top + (pick(i, 8) / 1000) * (h - top);
      at(c, x, y, () => box(c, -0.7, -0.3, 1.4, 0.6, 0.25, ['rgba(147,185,232,0.24)', 'rgba(240,214,136,0.2)', 'rgba(224,122,163,0.22)', 'rgba(10,14,36,0.25)'][i % 4]), { turn: (i % 7) * 0.45 });
    }
    // Pools of light from the spotlights, then the red carpet and its gold edges.
    for (const x of [66, 128, 196, 262]) soft(c, x, top + 12, 34, 12, '147,185,232', 0.13);
    box(c, 146.6, top, 26.8, h - top, 0, 'rgba(8,10,28,0.28)');
    c.fillStyle = down(c, top, h, '#a8425a', '#bd5068'); c.fillRect(148, top, 24, h - top);
    for (let y = top + 3; y < h; y += 5) for (let x = 151; x < 170; x += 5.6) oval(c, x + (Math.floor(y / 5) % 2) * 2.4, y, 0.45, 0.3, 'rgba(90,24,42,0.3)');
    for (const x of [148, 170.8]) { box(c, x, top, 1.2, h - top, 0, T.gold); box(c, x, top, 0.35, h - top, 0, T.goldLight); }
    c.fillStyle = down(c, top, top + 9, 'rgba(8,10,28,0.5)', 'rgba(8,10,28,0)'); c.fillRect(0, top, w, 9);
    // The entrance: a dark double door with gold handles, ropes between gold posts on both sides.
    box(c, 144.4, h - 13, 31.2, 16, 1.6, T.goldDark); box(c, 145.2, h - 12.4, 29.6, 16, 1.2, T.navy);
    for (const x of [146.6, 160.6]) { fade(c, x, h - 11, 12.8, 14, 0.6, '#2c3a66', '#1a2344'); c.strokeStyle = 'rgba(210,180,110,0.55)'; c.lineWidth = 0.4; c.beginPath(); c.roundRect(x + 1.6, h - 9.4, 9.6, 12, 0.6); c.stroke(); }
    box(c, 157.8, h - 7.6, 0.9, 5, 0.45, T.goldLight); box(c, 161.3, h - 7.6, 0.9, 5, 0.45, T.goldLight);
    bolt(c, 160, h - 12.6, 0.36, T.yellow);
    for (const [x0, x1] of [[127, 140], [180, 193]]) {
      line(c, `M${x0} ${h - 11.4}Q${(x0 + x1) / 2} ${h - 4} ${x1} ${h - 11.4}`, T.redDark, 1.7); line(c, `M${x0} ${h - 11.8}Q${(x0 + x1) / 2} ${h - 4.4} ${x1} ${h - 11.8}`, '#cf5f79', 0.8);
      for (const x of [x0, x1]) { shadow(c, x, h - 1.6, 3.4, 1.2, 0.5); oval(c, x, h - 1.8, 2.2, 0.8, T.goldDark); oval(c, x, h - 2.2, 2, 0.7, T.gold); box(c, x - 0.6, h - 12.4, 1.2, 10.4, 0.4, T.gold); box(c, x - 0.4, h - 12.4, 0.4, 10.4, 0.2, T.goldLight); oval(c, x, h - 13, 1.2, 1.1, T.gold); oval(c, x - 0.3, h - 13.3, 0.4, 0.35, '#fff6da'); }
    }
  }

  /** The height of the garland's wire at x: it sags between its hooks. */
  const garland = (x) => 2.6 + Math.sin((((x + 6) % 40) / 40) * Math.PI) * 3;

  /** The navy backdrop: garland of bulbs, white logo, pink neon, instant photos, the truss of the spotlights. */
  function wall(c, w, height, night) {
    c.fillStyle = night ? down(c, 0, height, '#121b36', '#1c2b4d') : down(c, 0, height, '#203358', '#30497a'); c.fillRect(0, 0, w, height);
    // The folds of the cloth.
    for (let x = 0; x < w; x += 10) {
      const g = c.createLinearGradient(x, 0, x + 10, 0);
      g.addColorStop(0, 'rgba(8,12,34,0.2)'); g.addColorStop(0.45, 'rgba(150,185,240,0.09)'); g.addColorStop(1, 'rgba(8,12,34,0.2)');
      c.fillStyle = g; c.fillRect(x, 0, 10, height);
    }
    c.fillStyle = down(c, 0, 5, 'rgba(8,10,28,0.7)', 'rgba(8,10,28,0)'); c.fillRect(0, 0, w, 5);
    // The garland.
    c.strokeStyle = '#0c1024'; c.lineWidth = 0.5; c.beginPath(); c.moveTo(0, garland(0));
    for (let x = 1; x <= w; x += 1) c.lineTo(x, garland(x));
    c.stroke();
    for (let i = 0, x = 4; x < w; x += 10, i += 1) {
      const color = [T.yellow, T.pink, T.orange, T.blueLight][i % 4]; const y = garland(x);
      soft(c, x, y + 1.8, night ? 5.5 : 3.6, night ? 5 : 3.2, rgb(color), night ? 0.65 : 0.38);
      box(c, x - 0.5, y - 0.2, 1, 0.9, 0.2, '#0c1024'); oval(c, x, y + 1.7, 0.95, 1.25, color); oval(c, x - 0.25, y + 1.3, 0.3, 0.4, 'rgba(255,255,255,0.8)');
    }
    // The logo, white and bright, by day and by night.
    if (night) soft(c, 58, 13, 56, 11, '190,210,255', 0.4);
    bolt(c, 13.4, 13.7, 1.02, 'rgba(6,9,26,0.45)'); name(c, 20.7, 9.7, 8, 'rgba(6,9,26,0.45)');
    bolt(c, 13, 13.1, 1.02, T.white); name(c, 20.2, 9.1, 8, T.white);
    // The SMILE neon: its tube, its halo, its two wires.
    soft(c, 58, 24, night ? 30 : 23, night ? 11 : 8, '240,110,165', night ? 0.7 : 0.42);
    line(c, 'M47 18.6V21M69 18.6V21', '#0c1024', 0.3);
    write(c, 'SMILE', 46.6, 21, 5.6, 2.6, 'rgba(240,100,160,0.5)', { gap: 5.6 }); write(c, 'SMILE', 46.6, 21, 5.6, 1.4, '#ff9cc4', { gap: 5.6 }); write(c, 'SMILE', 46.6, 21, 5.6, 0.5, '#fff0f6', { gap: 5.6 });
    // The wall of instant photos.
    const backs = ['#f7b267', '#7fc8f8', '#f49cbb', '#f0d688', '#93b9e8', '#a8d5a2'];
    for (let r = 0; r < 2; r += 1) for (let k = 0; k < 9; k += 1) {
      const n = r * 9 + k;
      at(c, 203 + k * 13, 12.6 + r * 11, () => {
        box(c, -4.2, -4.4, 9, 10, 0.4, 'rgba(6,9,26,0.4)'); box(c, -4.6, -4.9, 9.2, 10, 0.4, night ? '#c3cadb' : '#fbfbf8');
        c.translate(-3.8, -4.1); portrait(c, 7.6, 6.9, n + 1, backs[(k + r * 2) % 6]); c.translate(3.8, 4.1);
        if (night) box(c, -3.8, -4.1, 7.6, 6.9, 0, 'rgba(16,22,56,0.3)');
        oval(c, 0, -4.7, 0.75, 0.75, [T.red, T.yellow, T.blue][n % 3]); oval(c, -0.2, -4.9, 0.25, 0.25, '#ffffff');
      }, { turn: ((pick(n, 5) % 9) - 4) * 0.022 });
    }
    // The truss.
    const zigzag = c.createLinearGradient(0, 29.6, 0, 33.4); zigzag.addColorStop(0, '#9aa2b4'); zigzag.addColorStop(1, '#5a6172');
    c.strokeStyle = '#6f7788'; c.lineWidth = 0.45; c.beginPath(); c.moveTo(0, 33);
    for (let x = 0, up = true; x <= w; x += 3.5, up = !up) c.lineTo(x, up ? 33 : 30);
    c.stroke();
    c.fillStyle = zigzag; c.fillRect(0, 29.4, w, 0.9); c.fillRect(0, 32.6, w, 0.9);
    box(c, 0, height - 1.8, w, 1.8, 0, T.navy); box(c, 0, height - 1.8, w, 0.5, 0, T.blue);
  }

  /** The disc of light in front of the lead desk, a bolt on each side. */
  function rug(c, x, y, w, h) {
    const cx = x + w / 2; const cy = y + h / 2 + 2;
    soft(c, cx, cy, 50, 27, '250,226,150', 0.35);
    oval(c, cx, cy + 0.8, 37, 18.4, 'rgba(8,10,28,0.35)'); oval(c, cx, cy, 37, 18.4, T.navy2); oval(c, cx, cy, 35.6, 17.4, T.yellow); oval(c, cx, cy, 32.6, 15.6, '#fbf1cf');
    const g = c.createRadialGradient(cx, cy, 4, cx, cy, 33); g.addColorStop(0, 'rgba(255,255,255,0.9)'); g.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = g; c.beginPath(); c.ellipse(cx, cy, 32.6, 15.6, 0, 0, TAU); c.fill();
    for (const k of [-1, 1]) bolt(c, cx + k * 25, cy + 1, 1.1, T.navy2);
  }

  /** An instant camera; its big lens is the goldfish's tank. */
  function aquarium(c, x, y, t) {
    box(c, x - 1.4, y - 2, 43.6, 25.4, 4, 'rgba(6,9,26,0.45)');
    fade(c, x + 4, y - 5, 8, 4, [1.2, 1.2, 0, 0], T.pinkLight, T.pink); box(c, x + 3, y - 3.4, 10, 1.6, 0.6, T.black);
    fade(c, x - 2, y - 2.8, 44, 25.4, 4, '#474b59', '#23252d');
    c.strokeStyle = 'rgba(255,255,255,0.16)'; c.lineWidth = 0.5; c.beginPath(); c.roundRect(x - 1.4, y - 2.2, 42.8, 24.2, 3.5); c.stroke();
    // The brand's stripes run under the lens.
    [T.yellow, T.orange, T.pink, T.blueLight].forEach((color, i) => box(c, x - 2, y + 15.6 + i * 1.1, 44, 1.1, 0, color));
    // The lens.
    const lx = x + 14.4; const ly = y + 9.6;
    oval(c, lx, ly, 12.6, 12.4, '#15161b'); oval(c, lx, ly, 11.9, 11.7, '#8b92a4'); oval(c, lx, ly, 11, 10.8, '#2a2d36');
    c.save();
    c.beginPath(); c.arc(lx, ly, 10.2, 0, TAU); c.clip();
    at(c, lx - 14, ly - 10.5, () => {
      c.fillStyle = down(c, 0, 30, '#9fe2f5', '#3c9fcf'); c.fillRect(0, 0, 40, 30);
      V.tank(c, 0, 0, t, { tall: 30, water: ['#9fe2f5', '#3c9fcf'], sand: ['#f0d6a0', '#e0bd7c'], stones: [T.pink, T.pinkLight], weeds: ['#2f7d4f', '#4faf70'], shine: 0.8 });
    }, { scale: 0.7 });
    c.restore();
    c.strokeStyle = 'rgba(255,255,255,0.6)'; c.lineWidth = 0.9; c.lineCap = 'round'; c.beginPath(); c.arc(lx, ly, 8.8, Math.PI * 1.08, Math.PI * 1.4); c.stroke();
    // The flash, the viewfinder, the red eye.
    box(c, x + 28.4, y - 0.4, 11.4, 5.6, 1, '#15161b'); fade(c, x + 29, y + 0.2, 10.2, 4.4, 0.7, '#fffdf0', '#d5dbe8');
    for (let i = 1; i < 5; i += 1) box(c, x + 29 + i * 2, y + 0.4, 0.3, 4, 0, 'rgba(110,120,150,0.35)');
    box(c, x + 34, y + 7.4, 5.8, 5, 1, '#15161b'); fade(c, x + 34.8, y + 8.2, 4.2, 3.4, 0.6, '#5c7fae', '#22314e');
    bolt(c, x + 30.6, y + 10, 0.5, T.yellow);
  }

  /** A spotlight under the truss; its beam takes the colour of the stage. */
  function lamp(c, x, light) {
    V.lampGlow(c, x, 38, light);
    if (light) {
      c.globalAlpha = Math.max(0, Math.min(1, light.strength));
      c.fillStyle = down(c, 39, 60, `rgba(${rgb(light.color)},0.42)`, `rgba(${rgb(light.color)},0)`);
      c.beginPath(); c.moveTo(x - 2.4, 39); c.lineTo(x + 2.4, 39); c.lineTo(x + 10, 60); c.lineTo(x - 10, 60); c.fill();
      c.globalAlpha = 1;
    }
    box(c, x - 0.8, 29, 1.6, 4.6, 0.4, T.black); line(c, `M${x - 3.4} 37V34.4Q${x - 3.4} 33.2 ${x} 33.2Q${x + 3.4} 33.2 ${x + 3.4} 34.4V37`, T.black, 0.7);
    fade(c, x - 2.7, 33.8, 5.4, 5, [1.6, 1.6, 0.4, 0.4], '#5a5f6e', '#20222a');
    oval(c, x, 38.9, 2.7, 0.9, light ? light.color : '#6b7080'); if (light) oval(c, x, 38.9, 1.5, 0.45, '#ffffff');
  }

  /** A photo kiosk on its stand: lens and flash pads over a screen; a flash goes off now and then. */
  function plant(c, x, y, t) {
    const beat = (t + x * 37 + y * 53) % 6200; const flash = beat < 260 ? 1 - beat / 260 : 0; const n = Math.floor((t + x * 37 + y * 53) / 6200) % 9;
    shadow(c, x + 6.5, y + 18.4, 8, 2.4, 0.5);
    fade(c, x + 0.6, y + 16.6, 11.8, 2.2, 1, '#4a4e5b', T.black);
    line(c, `M${x + 5} ${y + 8}L${x + 3.4} ${y + 17}M${x + 8} ${y + 8}L${x + 9.6} ${y + 17}M${x + 4.2} ${y + 13}H${x + 8.8}`, '#7a8192', 0.9);
    if (flash) soft(c, x + 6.5, y - 0.6, 18, 15, '255,250,225', 0.75 * flash);
    fade(c, x - 0.8, y - 5, 14.6, 16.4, 2.4, '#3d414e', T.black);
    c.strokeStyle = 'rgba(255,255,255,0.2)'; c.lineWidth = 0.4; c.beginPath(); c.roundRect(x - 0.4, y - 4.6, 13.8, 15.6, 2.1); c.stroke();
    oval(c, x + 6.5, y - 1.8, 2.1, 2.1, T.white); oval(c, x + 6.5, y - 1.8, 1.4, 1.4, T.black); oval(c, x + 6.1, y - 2.2, 0.45, 0.45, T.blueLight);
    for (const dx of [0.8, 9.4]) box(c, x + dx, y - 2.9, 2.8, 2.2, 0.6, flash ? '#ffffff' : '#dfe4ee');
    at(c, x + 0.8, y + 1.2, () => { portrait(c, 5.7, 8.4, n, T.blue); at(c, 5.7, 0, () => portrait(c, 5.7, 8.4, n + 5, T.blue)); });
    if (flash) { c.globalAlpha = 0.8 * flash; box(c, x + 0.8, y + 1.2, 11.4, 8.4, 0, '#ffffff'); c.globalAlpha = 1; }
  }

  /** A director's chair: wooden frame, navy canvas back with the bolt. */
  function chair(c, x, y) {
    shadow(c, x, y + 1, 9, 3, 0.36);
    line(c, `M${x - 6.4} ${y - 1}L${x + 6.4} ${y - 6}M${x + 6.4} ${y - 1}L${x - 6.4} ${y - 6}`, T.woodDark, 1.1);
    for (const k of [-1, 1]) { box(c, x + k * 7.2 - 0.7, y - 18.4, 1.4, 17, 0.6, T.wood); box(c, x + k * 7.2 - 0.7, y - 18.4, 0.5, 17, 0.25, '#ecc878'); box(c, x + k * 7.8 - 1.8, y - 8.6, 3.6, 1.4, 0.6, T.wood); }
    fade(c, x - 7.4, y - 17.6, 14.8, 7.6, 0.8, '#45679c', '#284270');
    box(c, x - 6.8, y - 17, 13.6, 0.35, 0.1, 'rgba(255,255,255,0.35)'); box(c, x - 6.8, y - 10.9, 13.6, 0.35, 0.1, 'rgba(255,255,255,0.35)');
    bolt(c, x, y - 13.8, 0.55, T.yellow);
    fade(c, x - 6.6, y - 6.6, 13.2, 2.4, 0.6, '#35558a', '#22365e');
  }

  /** A dark table: the camera's screen, live and flashing while someone works; printed strips, a note. */
  function desk(c, x, y, accent, lit, t) {
    V.woodDesk(c, x, y, { front: ['#3a3f50', '#23262f'], drawer: 'rgba(255,255,255,0.05)', knob: T.gold, edge: '#191b22', top: ['#5b6176', '#454a5b'], shine: 'rgba(170,195,235,0.45)' });
    box(c, x - 15, y + 4.2, 30, 0.6, 0.3, T.gold);
    // Two strips, fanned.
    for (const [dx, turn, n] of [[-3.4, -0.16, 1], [0.6, 0.1, 5]]) at(c, x + dx, y + 0.5, () => {
      box(c, -1.4, -2.7, 3.2, 6.8, 0.3, 'rgba(6,9,26,0.35)'); box(c, -1.6, -3, 3.2, 6.8, 0.3, T.paper);
      for (let i = 0; i < 3; i += 1) at(c, -1.2, -2.6 + i * 2.05, () => { box(c, 0, 0, 2.4, 1.75, 0.1, ['#f7b267', '#7fc8f8', '#f49cbb'][(n + i) % 3]); oval(c, 1.2, 1, 0.55, 0.6, '#f3cda8'); shape(c, 'M.6 .9Q.7 .2 1.2 .2Q1.7 .2 1.8 .9z', '#3a2a22'); });
    }, { turn });
    at(c, x - 10.6, y, () => { box(c, -3, -2, 6.4, 5, 0.5, 'rgba(6,9,26,0.35)'); box(c, -3.2, -2.3, 6.4, 5, 0.5, T.paper); box(c, -3.2, -2.3, 6.4, 1.4, 0.4, accent); box(c, -2.3, 0, 4.4, 0.4, 0.2, '#b2b5c2'); box(c, -2.3, 1.1, 3.2, 0.4, 0.2, '#b2b5c2'); }, { turn: -0.07 });
    const flashing = lit && Math.floor(t / 300) % 6 === 0;
    V.monitor(c, x, y, lit, t, { glow: flashing ? '255,250,225' : '147,200,248', bright: flashing ? 0.8 : 0.36, stand: '#2c2f39', frame: '#15161b', on: '#7fc8f8', off: '#2a2f3d', text: '#7fc8f8' });
    if (!lit) return;
    if (flashing) { box(c, x + 5.4, y - 8.7, 9.6, 6.7, 1, '#fffdf0'); return; }
    // The live picture, another guest after each flash.
    at(c, x + 5.6, y - 8.5, () => portrait(c, 9.2, 6.3, Math.floor(t / 1800) + Math.round(x), '#7fc8f8'));
    c.strokeStyle = '#ffffff'; c.lineWidth = 0.35; c.beginPath();
    for (const [px, py, dx, dy] of [[6.4, -7.9, 1, 1], [14, -7.9, -1, 1], [6.4, -2.8, 1, -1], [14, -2.8, -1, -1]]) { c.moveTo(x + px + dx * 1.3, y + py); c.lineTo(x + px, y + py); c.lineTo(x + px, y + py + dy * 1.3); }
    c.stroke();
    if (Math.floor(t / 500) % 2) oval(c, x + 13, y - 7.1, 0.45, 0.45, '#ff5a5f');
  }

  /** The report: a printed strip of three pictures; read, it fades to grey. */
  function strip(c, x, y, read, t) {
    V.report(c, x, y, read, t, () => {
      box(c, -5.5, -3, 11, 6.4, 0.5, read ? '#c4c7d0' : '#ffffff');
      [T.pink, T.yellow, T.blueLight].forEach((color, i) => at(c, -5 + i * 3.4, -2.4, () => {
        if (read) { box(c, 0, 0, 3, 4, 0.2, i % 2 ? '#a9adb8' : '#9a9fac'); oval(c, 1.5, 2, 0.8, 0.9, '#c9ccd3'); oval(c, 1.5, 4.2, 1.3, 1, '#868b99'); return; }
        portrait(c, 3, 4, i * 2 + 1, color);
      }));
      box(c, -5, 2.2, 6.4, 0.5, 0.2, read ? '#a9adb8' : T.navyLight); if (!read) bolt(c, 4.4, 2.45, 0.14, T.pink);
    });
  }

  // ------------------------------------------------------------------------------- the costumes

  /** The photographer's strap, and the camera on the chest. */
  function camera(c, { side, back }) {
    if (back) { line(c, 'M-4.8 2.8L4.6 10', T.black, 1.1); return; }
    if (side) { line(c, 'M-2.4 2.2Q1 4 2.6 7', T.black, 1); } else line(c, 'M-5.2 3Q-4.4 6 -2.6 7.6M5.2 3Q4.4 6 2.6 7.6', T.black, 1);
    at(c, side ? 2.6 : 0, 8.8, () => {
      const w = side ? 2.8 : 4.6;
      box(c, -1.6, -3, 3.2, 1.6, 0.5, T.grey); fade(c, -w, -2.2, w * 2, 5, 1, '#565b6a', T.black);
      box(c, -w, -0.9, w * 2, 0.5, 0, T.pink);
      oval(c, side ? 1 : 0, 0.5, 2, 2, '#a5acbc'); oval(c, side ? 1 : 0, 0.5, 1.5, 1.5, T.black); oval(c, side ? 0.6 : -0.4, 0.1, 0.5, 0.5, T.blueLight);
      box(c, side ? -2.4 : 2.4, -1.8, 1.6, 0.8, 0.2, T.yellow);
    });
  }
  /** A bolt pin on the ear. */
  function pin(c, { side, back }) {
    if (back) return;
    const x = side ? -5 : -9.6; const y = side ? 3.4 : 4;
    bolt(c, x + 0.25, y + 0.3, 0.46, 'rgba(60,40,50,0.45)'); bolt(c, x, y, 0.46, '#ffdf6b');
  }

  /** A guest: pink party glasses with star corners, a feather boa; the shirt keeps its lens colour. */
  function guest(c, { side, back, t }) {
    const wide = side ? 3.9 : 5;
    for (let i = 0; i <= 8; i += 1) {
      const k = i / 4 - 1;
      at(c, k * wide, 0.5 + (1 - k * k) * (back ? 0.2 : 0.9), () => { oval(c, 0, 0, 1.25, 0.95, i % 2 ? T.pinkLight : T.pink); line(c, 'M-.6 .2L.5 -.4', 'rgba(255,255,255,0.55)', 0.25); }, { turn: k + Math.sin(t / 300 + i) * 0.14 });
    }
    if (!side && !back) at(c, 3.2, 1.6, () => { for (let i = 0; i < 3; i += 1) oval(c, 0, i * 1.1, 0.95, 0.8, i % 2 ? T.pinkLight : T.pink); }, { turn: Math.sin(t / 420) * 0.12 });
    if (back) { line(c, 'M-5.6 -5.4H-4.6M4.6 -5.4H5.6', T.pink, 0.7); return; }
    const star = (x, y) => at(c, x, y, () => shape(c, 'M0 -1.7L.5 -.5L1.7 -.4L.8 .4L1.1 1.6L0 .9L-1.1 1.6L-.8 .4L-1.7 -.4L-.5 -.5z', T.yellow));
    c.strokeStyle = T.pink; c.lineWidth = 0.95;
    if (side) {
      c.beginPath(); c.ellipse(2.9, -5.7, 2.4, 2.5, 0, 0, TAU); c.stroke();
      line(c, 'M.5 -6L-3.4 -6.4', T.pink, 0.8); star(1.2, -8);
      return;
    }
    for (const k of [-1, 1]) { c.beginPath(); c.ellipse(k * 2.4, -5.4, 2.3, 2.4, 0, 0, TAU); c.stroke(); }
    star(-4.6, -7.5); star(4.6, -7.5);
  }

  // ------------------------------------------------------- the little photobooth, in place of Willy

  const R = { edge: '#0f1223', body: ['#3c619c', '#203a66'], face: '#0a0c16', leg: '#59607a' };
  /** The strip it prints, hanging from its slot. */
  function printed(c, t) {
    box(c, -1.6, 0, 3.4, 5.6, 0.2, 'rgba(6,9,26,0.4)'); box(c, -1.7, -0.2, 3.4, 5.6, 0.2, T.paper);
    [T.pink, T.yellow, T.blueLight].forEach((color, i) => { box(c, -1.2, 0.3 + i * 1.7, 2.4, 1.4, 0.1, color); oval(c, 0, 1.1 + i * 1.7, 0.45, 0.5, '#f3cda8'); });
  }

  /** Willy as a photobooth on legs: a lens for an eye, a flash on top, a strip swinging; same moves as Willy. */
  function booth(c, x, y, dir, walking, seated, t, pose = {}) {
    const { asleep = false, carrying = false, angry = false, party = false } = pose;
    const side = dir === 'left' || dir === 'right';
    const back = dir === 'up';
    const swing = walking ? Math.sin((t / 480) * TAU) : 0;
    const nod = asleep ? 0.5 + Math.sin(t / 1000) * 0.5 : 0;
    if (!seated) shadow(c, x, y + 10.2, 7, 2.2);
    at(c, x, y - Math.abs(swing) * 0.6, () => {
      if (!seated) V.legs(c, walking || angry, t, side, R.leg, 2.2, 6);
      c.translate(0, nod);
      const arm = (k) => at(c, k * (side ? 0.4 : 5), 0.6, () => { box(c, -1, 0, 2, 4, 1, '#55648c'); oval(c, 0, 4.4, 1.25, 1.2, T.white); },
        { turn: angry ? -k * (0.95 + Math.sin(t / 60 + k) * 0.3) : party ? -k * 2.5 : carrying && side ? -1.25 : side ? -swing * k * 0.7 : -k * 0.2 + swing * 0.2 });
      if (side) arm(-1);
      const w = side ? 4 : 5.2;
      box(c, -w, -9.4, w * 2, 16.4, 1.6, R.edge); fade(c, -w + 0.5, -8.9, w * 2 - 1, 15.4, 1.2, ...R.body);
      // The flash bar on top.
      const pop = party ? Math.floor(t / 180) % 3 === 0 : angry ? Math.floor(t / 200) % 5 === 0 : false;
      if (pop) soft(c, 0, -9, 11, 7, '255,250,215', 0.7);
      box(c, -w + 0.7, -9, w * 2 - 1.4, 1.5, 0.6, asleep ? T.yellowDark : pop ? '#ffffff' : T.yellow);
      if (back) {
        // Its back: the curtain of the booth.
        for (let i = 0; i < 4; i += 1) fade(c, -3.8 + i * 1.95, -6.4, 1.8, 11.6, 0.6, T.pink, '#a84a70');
        box(c, -4.2, -6.9, 8.4, 0.8, 0.4, T.gold);
      } else {
        const fx = side ? 1.3 : 0; const fw = side ? 2.5 : 3.9;
        box(c, fx - fw, -7, fw * 2, 6.4, 1.3, R.face);
        c.save();
        c.beginPath(); c.rect(fx - fw, -7, fw * 2, 6.4); c.clip();
        const ring = angry ? '#ff7a70' : '#a5acbc';
        if (asleep || V.blinks(t, 9)) line(c, asleep ? `M${fx - 1.9} -3.9Q${fx} -2.7 ${fx + 1.9} -3.9` : `M${fx - 1.9} -3.8H${fx + 1.9}`, ring, 0.7);
        else {
          const look = side ? 0.4 : Math.sin(t / 900) * 0.5;
          oval(c, fx, -3.8, 2.6, 2.6, ring); oval(c, fx, -3.8, 2.05, 2.05, '#1b2740');
          oval(c, fx + look, -3.8, 1.35, 1.35, angry ? '#e5484d' : '#5a9be6'); oval(c, fx + look, -3.8, 0.65, 0.65, R.face); oval(c, fx + look + 0.6, -4.5, 0.45, 0.45, '#ffffff');
        }
        if (angry) line(c, `M${fx - 3} -6.6L${fx - 0.5} -5.3M${fx + 3} -6.6L${fx + 0.5} -5.3`, '#ff7a70', 0.8);
        c.restore();
        // The slot and its strip.
        box(c, fx - 2.5, 0.6, 5, 1, 0.5, R.face);
        at(c, fx, 1.2, () => printed(c, t), { scale: 0.86, turn: asleep ? 0 : Math.sin(t / 400) * 0.13 - swing * 0.12 });
        if (!side) { oval(c, -3.7, 3.6, 0.55, 0.55, T.pink); oval(c, 3.7, 3.6, 0.55, 0.55, asleep ? '#4f6b8f' : '#62d6a0'); }
      }
      if (side) arm(1); else { arm(-1); arm(1); }
      if (carrying && side) { oval(c, 6.4, 2.2, 3.2, 0.8, T.gold); at(c, 5, -0.8, () => V.coffeeCup(c, 0, 0, t)); }
      if (carrying && !side && !back) { oval(c, 0, 4.8, 4, 0.9, T.gold); at(c, -2.2, 1.4, () => V.coffeeCup(c, 0, 0, t)); }
      at(c, 0, -9.7, () => V.cap(c), { scale: 0.78, turn: asleep ? 0.2 : Math.sin(t / 500) * 0.05 + swing * 0.05 });
    }, { flip: dir === 'left' });
  }

  /** The photobooth after a fall: on its back, legs kicking, lens crossed out, flash sparking, its strip thrown out. */
  function boothFallen(c, x, y, dir, t) {
    shadow(c, x, y + 10, 14, 3);
    at(c, x, y + 5.6, () => {
      at(c, -14.6, 4.6, () => printed(c, t), { turn: 1.3 });
      for (const k of [-1, 1]) at(c, -7, k * 1.9, () => { box(c, -5, -1.2, 5.6, 2.4, 1.1, R.leg); oval(c, -5.2, 0, 1, 1.7, V.C.shoe); }, { turn: k * (0.12 + Math.sin(t / 120) * 0.1) });
      for (const k of [-1, 1]) at(c, 0, k * 4.6, () => { box(c, -1, -1, 4, 2, 1, '#55648c'); oval(c, 3.2, 0, 1.2, 1.2, T.white); }, { turn: k * 0.5 });
      box(c, -7.8, -5.2, 16.8, 10.4, 1.6, R.edge); fade(c, -7.3, -4.7, 15.8, 9.4, 1.2, ...R.body);
      const pop = Math.floor(t / 300) % 2;
      box(c, 7, -4.2, 1.5, 8.4, 0.6, pop ? '#ffffff' : T.yellow);
      box(c, 0, -3.8, 6.2, 7.6, 1.2, R.face); oval(c, 3.1, 0, 2.6, 2.6, '#a5acbc'); oval(c, 3.1, 0, 2.05, 2.05, '#1b2740');
      line(c, 'M1.9 -1.2l2.4 2.4M4.3 -1.2l-2.4 2.4', '#ff7a70', 0.75);
      box(c, -2.2, -2.4, 1, 4.8, 0.5, R.face);
      if (pop) { soft(c, 11, -5, 5, 5, '255,250,215', 0.7); shape(c, 'M11 -8.4l.6 1.8l1.8 .6l-1.8 .6l-.6 1.8l-.6 -1.8l-1.8 -.6l1.8 -.6z', '#fff3b0'); oval(c, 8.8, -7.8, 0.45, 0.45, '#ffffff'); oval(c, 13.2, -3, 0.45, 0.45, T.yellow); }
      at(c, 14.4, 4, () => V.cap(c), { turn: 1.45 + Math.sin(t / 200) * 0.09, scale: 0.75 });
    }, { flip: dir === 'left' });
  }

  V.addTheme('tcheezebox', {
    floor, wall, rug, aquarium, lamps: [66, 122, 198, 262], lamp, plant, chair, desk, envelope: strip, glow: '50,60,120',
    wear: {
      goldfish: { over: guest },
      elephant: { body: camera, head: pin },
      dunce: { draw: booth, drawFallen: boothFallen },
    },
  });
}());
