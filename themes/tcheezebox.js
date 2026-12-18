// EGM Office room theme « tcheezebox » (Tcheezebox, photobooths for events): decor, costumes and
// report, drawn in code. A company theme in its own extension: EGM Office loads it after its own
// themes and files it under « bastlam.egm-office-theme-tcheezebox/tcheezebox » (see EGM Office's
// media/themes/COMPANY-THEMES.md).
(function () {
  'use strict';
  const S = window.EGMSprites;
  const { rect, mix, P } = S;
  const C = S.characters;
  const { hash, headY, stepOf, mirrored, bobOf, sparkle, INK } = window.EGMThemeKit;

  // ---------------------------------------------------------------------------------------------
  // Tcheezebox: an event night with photobooths, in the brand's colours softened (navy, yellow,
  // pink, orange, blue). A navy backdrop with the white lightning-bolt logo and a pink « SMILE » neon,
  // a garland of bulbs, a wall of instant photos, spotlights on a truss; a navy carpet and a
  // red carpet down to the entrance, between gold posts and velvet ropes.
  // Dark tables with a camera screen that flashes while the reviewer works, navy director's
  // chairs, photo kiosks in the corners, an instant camera whose lens is the Goldfish's tank. The
  // Elephant is the photographer, the Goldfish are guests in party glasses and boas, the dunce
  // is a little photobooth printing its strip.
  const T = {
    navy: '#0f1223', navy2: '#24395c', navyLight: '#33507c', ink: '#1d1d1f', white: '#ffffff', mist: '#d9dee8',
    yellow: '#e8cf86', yellowDark: '#bfa060', pink: '#d9739a', pinkLight: '#f2a7c3', orange: '#e5b07a', blue: '#4a7fc0', blueLight: '#8fb5e3', red: '#a8475b', redDark: '#7f3445',
    truss: '#6f7684', trussDark: '#4a505c', bulbOff: '#5a5e6e', glowYellow: '#f3e6bf',
    carpet: '#2a3350', carpetDark: '#232b45', carpetLight: '#323d5e', gold: '#c9ac6a', goldLight: '#e3cd96',
    photo1: '#f7b267', photo2: '#7fc8f8', photo3: '#f49cbb', face: '#f1c9a5',
    table: '#2a2d36', tableTop: '#3a3e4a', tableEdge: '#1a1c22', screen: '#11151f', flash: '#fffbe6',
    kiosk: '#16171c', canvas: '#22365e', canvasDark: '#162544', wood: '#c99a2e',
    camera: '#26282f', cameraLight: '#3b3e48', lensRim: '#7a8296', water: '#5fb0df', waterLight: '#bfe6f7', weed: '#3f9a5a',
    door: '#141829', doorEdge: '#2e3657',
    strap: '#121318', boa: '#d9739a', boaLight: '#f5c4d6', glasses: '#d9739a',
    booth: '#193256', boothEdge: '#0f1223', boothFace: '#0a0c16', lensBlue: '#5a9be6', leg: '#4a505c', paper: '#f7f7f2',
  };

  // The logo: a lightning bolt, then TCHEEZEBOX in bold geometric capitals (6×7 glyphs, 2 px strokes).
  const GLYPHS = {
    T: ['######', '######', '..##..', '..##..', '..##..', '..##..', '..##..'],
    C: ['.#####', '##....', '##....', '##....', '##....', '##....', '.#####'],
    H: ['##..##', '##..##', '##..##', '######', '##..##', '##..##', '##..##'],
    E: ['######', '##....', '##....', '#####.', '##....', '##....', '######'],
    Z: ['######', '....##', '...##.', '######', '.##...', '##....', '######'],
    B: ['#####.', '##..##', '##..##', '#####.', '##..##', '##..##', '#####.'],
    O: ['.####.', '##..##', '##..##', '##..##', '##..##', '##..##', '.####.'],
    X: ['##..##', '##..##', '.####.', '..##..', '.####.', '##..##', '##..##'],
  };
  const BOLT = ['...##', '..##.', '.##..', '#####', '..##.', '.##..', '##...'];
  const SMALL = {
    S: ['.##', '#..', '.#.', '..#', '##.'], M: ['#.#', '###', '###', '#.#', '#.#'], I: ['###', '.#.', '.#.', '.#.', '###'],
    L: ['#..', '#..', '#..', '#..', '###'], E: ['###', '#..', '##.', '#..', '###'],
  };
  function bitmap(ctx, x, y, rows, color) {
    rows.forEach((row, r) => { for (let c = 0; c < row.length; c += 1) if (row[c] === '#') rect(ctx, x + c, y + r, 1, 1, color); });
  }
  function logo(ctx, x, y) {
    bitmap(ctx, x, y, BOLT, T.white);
    let cx = x + 8;
    for (const ch of 'TCHEEZEBOX') { bitmap(ctx, cx, y, GLYPHS[ch], T.white); cx += 7; }
  }

  /** The navy carpet, its weave, the red carpet down the middle to the entrance. */
  function eventFloor(ctx, w, h, top) {
    rect(ctx, 0, top, w, h - top, T.carpet);
    for (let y = top; y < h; y += 5) {
      for (let x = 0; x < w; x += 6) {
        const n = hash(x, y);
        if (n % 7 === 1) rect(ctx, x + (n % 5), y + ((n >>> 3) % 4), 2, 1, T.carpetLight);
        else if (n % 7 === 2) rect(ctx, x + (n % 5), y + ((n >>> 3) % 4), 2, 1, T.carpetDark);
      }
    }
    // The red carpet, gold edges.
    rect(ctx, 149, top, 22, h - top, T.red);
    rect(ctx, 149, top, 1, h - top, T.gold); rect(ctx, 170, top, 1, h - top, T.gold);
    for (let y = top + 2; y < h; y += 6) rect(ctx, 152 + (hash(3, y) % 14), y, 2, 1, T.redDark);
  }

  /** The backdrop: navy, a bulb garland, the logo, a « SMILE » neon, a wall of photos, the truss. */
  function eventWall(ctx, w, height, night = 0) {
    const dim = (c, k = 0.5) => (night ? mix(c, T.navy, night * k) : c);
    rect(ctx, 0, 0, w, height, dim(T.navy2, 0.6));
    rect(ctx, 0, 0, w, 3, dim(T.navy, 0.3));
    // Backdrop panels, slightly lighter seams.
    for (let x = 40; x < w; x += 40) rect(ctx, x, 3, 1, height - 3, dim(T.navyLight, 0.6));
    // The garland: a sagging wire, bulbs in the brand's colours, haloed at night.
    const bulbs = [T.yellow, T.pink, T.orange, T.blueLight];
    for (let x = 0; x < w; x += 2) rect(ctx, x, 3 + Math.round(Math.sin((x / w) * Math.PI * 6) ** 2 * 2), 2, 1, dim(T.trussDark, 0.2));
    for (let i = 0, x = 6; x < w; x += 12, i += 1) {
      const y = 4 + Math.round(Math.sin((x / w) * Math.PI * 6) ** 2 * 2);
      if (night > 0) {
        ctx.globalAlpha = 0.35 * night;
        rect(ctx, x - 2, y - 1, 5, 4, bulbs[i % 4]);
        ctx.globalAlpha = 1;
      }
      rect(ctx, x, y, 1, 2, bulbs[i % 4]);
    }
    // The white logo, which stays bright at night.
    logo(ctx, 12, 10);
    // The pink neon: SMILE, glowing.
    ctx.globalAlpha = 0.25 + 0.25 * night;
    rect(ctx, 30, 19, 23, 7, T.pink);
    ctx.globalAlpha = 1;
    let nx = 32;
    for (const ch of 'SMILE') { bitmap(ctx, nx, 20, SMALL[ch], T.pinkLight); nx += 4; }
    rect(ctx, 31, 26, 21, 1, dim(T.pink, 0.2));
    // The photo wall: instant photos, slightly askew, pinned in a grid.
    const photos = [T.photo1, T.photo2, T.photo3, T.yellow, T.blueLight, T.orange];
    for (let r = 0; r < 2; r += 1) {
      for (let c = 0; c < 9; c += 1) {
        const px = 200 + c * 13 + (hash(c, r) % 2);
        const py = 7 + r * 10 + (hash(r, c) % 2);
        rect(ctx, px, py, 9, 9, dim(T.mist, 0.4));
        rect(ctx, px + 1, py + 1, 7, 6, dim(photos[(c + r * 3) % photos.length], 0.4));
        rect(ctx, px + 3, py + 3, 3, 3, dim(T.face, 0.4)); rect(ctx, px + 3, py + 2, 3, 1, dim(T.ink, 0.4));
        rect(ctx, px + 4, py, 1, 1, dim(T.red, 0.2));
      }
    }
    // The truss across the wall, the spotlights hang from it.
    rect(ctx, 0, 25, w, 1, T.truss); rect(ctx, 0, 28, w, 1, T.truss);
    for (let x = 0; x < w; x += 4) { rect(ctx, x, 26, 1, 1, T.trussDark); rect(ctx, x + 2, 27, 1, 1, T.trussDark); }
    rect(ctx, 0, height - 2, w, 2, dim(T.navy, 0.3));
    rect(ctx, 0, height - 2, w, 1, dim(T.blue, 0.4));
  }

  /** An instant camera, its big round lens a window on the Goldfish's tank, one swimming in it. */
  function instantCamera(ctx, x, y, t) {
    rect(ctx, x, y + 2, 40, 20, T.camera);
    rect(ctx, x, y + 2, 40, 1, T.cameraLight);
    // Rainbow stripe in the brand's colours.
    rect(ctx, x + 2, y + 19, 36, 1, T.yellow); rect(ctx, x + 2, y + 20, 36, 1, T.orange);
    rect(ctx, x + 26, y + 4, 10, 4, T.cameraLight); rect(ctx, x + 27, y + 5, 8, 2, T.flash); // flash
    rect(ctx, x + 4, y, 6, 2, T.cameraLight); rect(ctx, x + 5, y, 4, 1, T.pink); // shutter button
    // The lens: a square-cornered round window, water, weeds, the fish.
    rect(ctx, x + 5, y + 4, 20, 15, T.lensRim);
    rect(ctx, x + 7, y + 5, 16, 13, T.water); rect(ctx, x + 6, y + 6, 18, 11, T.water);
    rect(ctx, x + 7, y + 5, 16, 1, T.waterLight);
    for (const [px, ph] of [[9, 5], [11, 3], [20, 6]]) rect(ctx, x + px, y + 17 - ph, 1, ph, T.weed);
    S.swimmer(ctx, x + 11, y + 6, t);
    rect(ctx, x + 2, y + 9, 2, 5, T.cameraLight);
  }

  /**
   * A photo kiosk in the corner: a rounded black head with a round white lens and two flash pads,
   * a screen showing a picture below them, an A-frame stand on a black base.
   */
  function photoKiosk(ctx, x, y) {
    // Head.
    rect(ctx, x + 1, y - 1, 11, 11, T.kiosk); rect(ctx, x, y, 13, 9, T.kiosk);
    rect(ctx, x + 1, y - 1, 11, 1, T.cameraLight);
    rect(ctx, x + 5, y, 3, 3, T.white); rect(ctx, x + 4, y + 1, 5, 1, T.white); rect(ctx, x + 6, y + 1, 1, 1, T.kiosk); // the lens
    rect(ctx, x + 1, y + 1, 2, 1, T.mist); rect(ctx, x + 10, y + 1, 2, 1, T.mist); // flash pads
    // The screen: two guests posing, in the brand's colours.
    rect(ctx, x + 1, y + 4, 11, 5, T.blue);
    for (const [px, body] of [[3, T.pink], [7, T.yellow]]) {
      rect(ctx, x + px, y + 4, 3, 1, T.ink); rect(ctx, x + px, y + 5, 3, 2, T.face); rect(ctx, x + px - 1, y + 7, 5, 2, body);
    }
    // Neck, A-frame stand, base.
    rect(ctx, x + 4, y + 10, 5, 2, T.kiosk);
    rect(ctx, x + 4, y + 12, 1, 3, T.leg); rect(ctx, x + 3, y + 15, 1, 3, T.leg);
    rect(ctx, x + 8, y + 12, 1, 3, T.leg); rect(ctx, x + 9, y + 15, 1, 3, T.leg);
    rect(ctx, x + 1, y + 18, 11, 2, T.kiosk); rect(ctx, x + 1, y + 18, 11, 1, T.cameraLight);
  }

  /** The entrance: a dark double door, gold handles, gold posts and velvet ropes on each side. */
  function eventDoor(ctx, x, y) {
    rect(ctx, x - 2, y - 2, 28, 14, T.doorEdge);
    rect(ctx, x, y, 24, 12, T.door);
    rect(ctx, x + 11, y, 2, 12, T.doorEdge);
    rect(ctx, x + 9, y + 5, 1, 3, T.gold); rect(ctx, x + 14, y + 5, 1, 3, T.gold);
    for (const px of [x - 8, x + 30]) { rect(ctx, px, y + 1, 2, 10, T.gold); rect(ctx, px - 1, y, 4, 2, T.goldLight); rect(ctx, px - 1, y + 10, 4, 1, T.gold); }
    rect(ctx, x - 6, y + 3, 4, 1, T.red); rect(ctx, x - 5, y + 4, 2, 1, T.redDark);
    rect(ctx, x + 26, y + 3, 4, 1, T.red); rect(ctx, x + 27, y + 4, 2, 1, T.redDark);
  }

  /** A navy director's chair with a yellow frame. */
  function directorChair(ctx, x, y) {
    rect(ctx, x - 7, y - 15, 1, 10, T.wood); rect(ctx, x + 6, y - 15, 1, 10, T.wood);
    rect(ctx, x - 6, y - 14, 12, 4, T.canvas); rect(ctx, x - 6, y - 14, 12, 1, T.navyLight);
    rect(ctx, x - 6, y - 11, 12, 1, T.canvasDark);
    rect(ctx, x - 8, y - 9, 3, 1, T.wood); rect(ctx, x + 5, y - 9, 3, 1, T.wood);
    rect(ctx, x - 1, y - 13, 2, 2, T.yellow);
  }

  /**
   * A dark table: a camera screen on the right (the office's monitor) showing the live picture and
   * flashing while the reviewer works, printed strips, and a note marked with the lens colour.
   */
  function eventDesk(ctx, x, y, accent, lit, t) {
    rect(ctx, x - 14, y + 2, 28, 12, T.table);
    rect(ctx, x - 14, y, 28, 11, T.tableTop);
    rect(ctx, x - 14, y, 28, 1, T.navyLight); rect(ctx, x - 14, y + 10, 28, 1, T.tableEdge);
    const flashing = lit && Math.floor(t / 300) % 6 === 0;
    if (lit) {
      ctx.globalAlpha = flashing ? 0.35 : 0.15;
      rect(ctx, x + 1, y - 12, 16, 12, flashing ? T.flash : T.blueLight);
      ctx.globalAlpha = 1;
    }
    rect(ctx, x + 3, y - 10, 12, 9, T.camera);
    rect(ctx, x + 4, y - 9, 10, 7, lit ? (flashing ? T.flash : T.photo2) : T.screen);
    if (lit && !flashing) { rect(ctx, x + 7, y - 7, 3, 3, T.face); rect(ctx, x + 7, y - 8, 3, 1, T.ink); rect(ctx, x + 6, y - 4, 5, 2, T.pink); }
    rect(ctx, x + 8, y - 1, 2, 1, T.camera); rect(ctx, x + 6, y, 6, 1, T.cameraLight);
    // Printed strips, fanned.
    for (const [sx, c] of [[-4, T.photo1], [0, T.photo3]]) {
      rect(ctx, x + sx, y + 2, 3, 7, T.paper);
      rect(ctx, x + sx + 1, y + 3, 1, 1, c); rect(ctx, x + sx + 1, y + 5, 1, 1, c); rect(ctx, x + sx + 1, y + 7, 1, 1, c);
    }
    rect(ctx, x - 13, y + 2, 6, 5, P.paper);
    rect(ctx, x - 13, y + 1, 4, 1, accent);
  }

  /** A spotlight disc on the carpet in front of the Elephant, the lightning bolt in the middle. */
  function spotlightMat(ctx, x, y, w, h) {
    rect(ctx, x + 3, y, w - 6, h, T.navy2); rect(ctx, x, y + 3, w, h - 6, T.navy2);
    rect(ctx, x + 4, y + 1, w - 8, h - 2, T.yellow); rect(ctx, x + 1, y + 4, w - 2, h - 8, T.yellow);
    rect(ctx, x + 6, y + 3, w - 12, h - 6, T.glowYellow); rect(ctx, x + 3, y + 6, w - 6, h - 12, T.glowYellow);
    bitmap(ctx, x + Math.floor(w / 2) - 3, y + Math.floor(h / 2) - 4, BOLT, T.navy);
  }

  /** A spotlight hanging from the truss; its beam takes the stage colour. */
  function spotlight(ctx, x, light) {
    rect(ctx, x, 29, 1, 1, T.trussDark);
    rect(ctx, x - 2, 30, 5, 4, T.camera); rect(ctx, x - 2, 30, 5, 1, T.cameraLight);
    rect(ctx, x - 1, 34, 3, 1, light ? light.color : T.bulbOff);
    if (!light) return;
    for (let i = 0; i < 8; i += 1) {
      ctx.globalAlpha = (0.22 - i * 0.02) * light.strength;
      rect(ctx, x - 1 - Math.floor(i / 2), 35 + i, 3 + Math.floor(i / 2) * 2, 1, light.color);
    }
    ctx.globalAlpha = 1;
  }

  function photographerElephant(ctx, x, y, mode, t, walk = null) {
    C.elephant(ctx, x, y, mode, t, walk);
    const h = headY(y, mode, t);
    const dir = walk?.dir ?? 'down';
    // The camera's strap over the shoulders.
    rect(ctx, x - 5, h + 3, 1, 4, T.strap); rect(ctx, x + 4, h + 3, 1, 4, T.strap);
    if (dir === 'up') { rect(ctx, x - 5, h + 3, 10, 1, T.strap); return; }
    // The camera on the chest, below the trunk, its flash yellow.
    const ex = dir === 'left' ? -2 : dir === 'right' ? 2 : 0;
    rect(ctx, x - 4 + ex, h + 7, 8, 4, T.camera); rect(ctx, x - 4 + ex, h + 7, 8, 1, T.cameraLight);
    rect(ctx, x - 1 + ex, h + 8, 3, 3, T.lensRim); rect(ctx, x + ex, h + 9, 1, 1, T.blueLight);
    rect(ctx, x + 2 + ex, h + 7, 2, 1, T.yellow);
    // A lightning-bolt pin on the ear.
    rect(ctx, x - 9, h - 2, 1, 1, T.yellow); rect(ctx, x - 8, h - 1, 1, 1, T.yellow); rect(ctx, x - 9, h, 1, 1, T.yellow);
  }

  function guestGoldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha) {
    C.goldfish(ctx, x, y, shirt, dir, walking, seated, t, alpha);
    ctx.globalAlpha = alpha;
    // A pink feather boa round the neck (the shirt, its lens colour, stays in view).
    rect(ctx, x - 5, y, 10, 1, T.boa);
    for (let i = -5; i < 5; i += 2) rect(ctx, x + i, y + ((i + 5) % 4 ? 1 : -1), 1, 1, T.boaLight);
    // Oversized party glasses in pink, yellow star corners.
    if (dir !== 'up') {
      const ex = dir === 'left' ? -2 : dir === 'right' ? 1 : 0;
      for (const gx of [x - 3 + ex, x + ex]) {
        rect(ctx, gx, y - 7, 4, 1, T.glasses); rect(ctx, gx, y - 4, 4, 1, T.glasses);
        rect(ctx, gx, y - 6, 1, 2, T.glasses); rect(ctx, gx + 3, y - 6, 1, 2, T.glasses);
      }
      rect(ctx, x - 4 + ex, y - 8, 1, 1, T.yellow); rect(ctx, x + 4 + ex, y - 8, 1, 1, T.yellow);
    }
    ctx.globalAlpha = 1;
  }

  /** Willy's paper cone on the booth's roof. */
  function cone(ctx, x, y, tilt) {
    rect(ctx, x - 2, y - 11, 4, 2, P.paper); rect(ctx, x - 1 + tilt, y - 14, 2, 3, P.paper); rect(ctx, x + tilt, y - 16, 1, 2, P.paper);
    rect(ctx, x - 1 + tilt, y - 13, 2, 1, P.bad); rect(ctx, x - 2, y - 10, 4, 1, '#c9c4b0');
  }

  /** Willy as a little photobooth on legs: a lens for a face, a flash on top, a strip printing out. */
  function photobooth(ctx, x, y, dir, walking, seated, t, asleep = false) {
    if (asleep) y += Math.floor(t / 1600) % 2;
    const step = stepOf(walking, t, 180);
    if (!seated) {
      rect(ctx, x - 3, y + 7, 2, 3 - step, T.leg); rect(ctx, x + 1, y + 7, 2, 2 + step, T.leg);
      rect(ctx, x - 4, y + 10 - step, 3, 1, T.boothEdge); rect(ctx, x + 1, y + 9 + step, 3, 1, T.boothEdge);
    }
    rect(ctx, x - 6, y + 1 + step, 1, 4, T.boothEdge); rect(ctx, x + 5, y + 2 - step, 1, 4, T.boothEdge);
    rect(ctx, x - 5, y - 9, 10, 17, T.boothEdge);
    rect(ctx, x - 4, y - 8, 8, 15, T.booth);
    rect(ctx, x - 4, y - 8, 8, 1, T.yellow); // the flash bar
    if (dir !== 'up') {
      const ex = dir === 'left' ? -1 : dir === 'right' ? 1 : 0;
      rect(ctx, x - 3 + ex, y - 6, 6, 5, T.boothFace);
      if (asleep) rect(ctx, x - 2 + ex, y - 4, 4, 1, T.lensRim);
      else { rect(ctx, x - 2 + ex, y - 5, 4, 3, T.lensRim); rect(ctx, x - 1 + ex, y - 4, 2, 1, T.lensBlue); rect(ctx, x - 1 + ex, y - 5, 1, 1, T.white); }
      // The print slot and its strip, swinging.
      rect(ctx, x - 3, y + 2, 6, 1, T.boothFace);
      const swing = asleep ? 0 : Math.round(Math.sin(t / 400));
      rect(ctx, x - 1 + swing, y + 3, 3, 4, T.paper);
      rect(ctx, x + swing, y + 4, 1, 1, T.pink); rect(ctx, x + swing, y + 6, 1, 1, T.blueLight);
    }
    cone(ctx, x, y + 1, asleep ? 1 : Math.round(Math.sin(t / 500)));
  }

  function photoboothFallen(ctx, x, y, dir, t) {
    const at = mirrored(ctx, x, y, dir === 'left');
    const kick = Math.floor(t / 180) % 2;
    at(-9, 4, 17, 8, T.boothEdge); at(-8, 5, 15, 6, T.booth); at(7, 5, 1, 6, T.yellow);
    at(-6, 1 + kick, 2, 3, T.leg); at(-1, 2 - kick, 2, 2, T.leg); // legs in the air
    at(-6, 1 + kick, 2, 1, T.boothEdge); at(-1, 2 - kick, 2, 1, T.boothEdge);
    at(1, 5, 5, 5, T.boothFace); at(2, 6, 3, 1, T.lensRim); at(2, 8, 3, 1, T.lensRim); // the lens, crossed out
    if (Math.floor(t / 300) % 2) { at(9, 2, 1, 1, T.flash); at(11, 1, 1, 1, T.flash); at(10, 4, 1, 1, T.yellow); }
    // The strip, fallen out, and the paper cone rolled away, rocking.
    at(-12, 10, 6, 2, T.paper); at(-11, 10, 1, 1, T.pink); at(-9, 10, 1, 1, T.blueLight);
    const rock = Math.round(Math.sin(t / 200));
    at(13, 8 + rock, 2, 2, P.paper); at(15, 7, 3, 3, P.paper); at(18, 8 - rock, 2, 2, P.paper);
    at(15, 8, 1, 2, P.bad); at(13, 10, 7, 1, P.outline);
  }

  // The report waiting on a desk (same footprint as the envelope).
  /** Tcheezebox: a printed photo strip, three pictures; read, it fades to grey. */
  function photoStrip(ctx, x, y, read, t) {
    const top = y - 1 - bobOf(read, t);
    rect(ctx, x + 1, top, 6, 8, INK);
    rect(ctx, x + 2, top + 1, 4, 6, read ? '#c9ccd3' : '#fbfaf5');
    rect(ctx, x + 3, top + 1, 2, 1, read ? '#9ea3ad' : '#d9739a');
    rect(ctx, x + 3, top + 3, 2, 1, read ? '#aeb2bb' : '#e8cf86');
    rect(ctx, x + 3, top + 5, 2, 1, read ? '#9ea3ad' : '#8fb5e3');
    if (read) return;
    sparkle(ctx, x, top, t);
  }

  S.addTheme('tcheezebox', {
    floor: eventFloor, wall: eventWall, aquarium: instantCamera, plant: photoKiosk, door: eventDoor,
    chair: directorChair, desk: eventDesk, rug: spotlightMat, lamp: spotlight, night: '#090b1c',
    characters: { elephant: photographerElephant, goldfish: guestGoldfish, dunce: photobooth, dunceFallen: photoboothFallen },
    envelope: photoStrip,
  });
}());
