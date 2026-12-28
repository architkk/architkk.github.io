/* The looping pictures. Put <canvas data-loop="swarm"></canvas> on a page to play one.
   Each picture is a function of p, which runs from 0 to 1 and starts again, so the loop has no visible jump. */
{
  const C = { main: '#1F5FD0', deep: '#174FB4', ink: '#0B1F3A', soft: '#CFE0F7', page: '#F5F8FC', gold: '#F2B441', white: '#fff' };
  const TAU = Math.PI * 2, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const ease = x => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); };
  const between = (p, a, b) => ease((p - a) / (b - a));
  const seeded = n => () => (n = (n * 16807) % 2147483647) / 2147483647;
  const shape = (g, fill, path) => { g.beginPath(); path(); g.fillStyle = fill; g.fill(); };
  const stroke = (g, col, w, path) => { g.beginPath(); path(); g.strokeStyle = col; g.lineWidth = w; g.stroke(); };
  const blade = (g, x, y, r, t, col) => { /* a spinning rotor seen from the side */
    g.globalAlpha = .35; shape(g, col, () => g.ellipse(x, y, r, r * .1, 0, 0, 7)); g.globalAlpha = 1;
    stroke(g, col, Math.max(1.5, r * .09), () => { const k = r * Math.cos(t); g.moveTo(x - k, y); g.lineTo(x + k, y); });
  };
  function aircraft(g, u, t, body, shade, dark) { /* seen from the front: a long wing carrying the lift rotors */
    stroke(g, dark, u * .035, () => { g.moveTo(-u * .1, u * .1); g.lineTo(-u * .2, u * .34); g.moveTo(u * .1, u * .1); g.lineTo(u * .2, u * .34); });
    for (const x of [-.2, .2]) shape(g, dark, () => g.roundRect(u * x - u * .035, u * .27, u * .07, u * .13, u * .03));
    shape(g, shade, () => { g.moveTo(-u * .035, -u * .1); g.lineTo(-u * .02, -u * .56); g.lineTo(u * .02, -u * .56); g.lineTo(u * .035, -u * .1); });
    shape(g, shade, () => g.roundRect(-u * .36, -u * .58, u * .72, u * .045, u * .02));
    shape(g, body, () => { g.moveTo(0, -u * .23); g.lineTo(u * 1.2, -u * .2); g.lineTo(u * 1.2, -u * .165); g.lineTo(0, -u * .1); g.lineTo(-u * 1.2, -u * .165); g.lineTo(-u * 1.2, -u * .2); });
    shape(g, shade, () => { g.moveTo(-u * 1.2, -u * .182); g.lineTo(0, -u * .15); g.lineTo(u * 1.2, -u * .182); g.lineTo(u * 1.2, -u * .165); g.lineTo(0, -u * .1); g.lineTo(-u * 1.2, -u * .165); });
    [-.92, -.5, .5, .92].forEach((x, i) => {
      shape(g, dark, () => g.ellipse(u * x, -u * .17, u * .05, u * .065, 0, 0, 7));
      stroke(g, dark, u * .035, () => { g.moveTo(u * x, -u * .2); g.lineTo(u * x, -u * .32); }); blade(g, u * x, -u * .32, u * .2, t * 17 + i, dark);
    });
    shape(g, body, () => g.ellipse(0, 0, u * .19, u * .23, 0, 0, 7));
    shape(g, shade, () => { g.ellipse(0, 0, u * .19, u * .23, 0, .15, Math.PI - .15); });
    shape(g, dark, () => { g.moveTo(-u * .15, -u * .02); g.quadraticCurveTo(-u * .12, -u * .17, 0, -u * .18); g.quadraticCurveTo(u * .12, -u * .17, u * .15, -u * .02); g.quadraticCurveTo(0, u * .03, -u * .15, -u * .02); });
  }
  function drone(g, u, t) {
    stroke(g, C.soft, u * .09, () => { g.moveTo(-u * .74, -u * .1); g.lineTo(u * .74, -u * .1); });
    stroke(g, C.ink, u * .05, () => { g.moveTo(-u * .2, u * .1); g.lineTo(-u * .32, u * .36); g.moveTo(u * .2, u * .1); g.lineTo(u * .32, u * .36); });
    shape(g, C.white, () => g.roundRect(-u * .32, -u * .2, u * .64, u * .32, u * .12));
    shape(g, C.soft, () => g.roundRect(-u * .32, 0, u * .64, u * .12, [0, 0, u * .12, u * .12]));
    shape(g, C.ink, () => g.arc(0, u * .13, u * .1, 0, 7));
    [-.74, .74].forEach((x, i) => { shape(g, C.ink, () => g.roundRect(u * x - u * .06, -u * .26, u * .12, u * .2, u * .03)); blade(g, u * x, -u * .28, u * .42, t * 19 + i, C.white); });
  }
  function arm(g, u, floor, reach) {
    const bx = u * .95, by = floor - u * .3, tx = -u * .12, L = reach * .56; /* two links, solved for the gripper position */
    const dx = tx - bx, dy = -by, d = Math.min(Math.hypot(dx, dy), 2 * L * .995), m = Math.atan2(dy, dx), k = Math.acos(d / (2 * L));
    const ex = bx + L * Math.cos(m + k), ey = by + L * Math.sin(m + k);
    shape(g, C.ink, () => g.roundRect(bx - u * .42, floor - u * .16, u * .84, u * .16, 3)); shape(g, C.soft, () => { g.moveTo(bx - u * .26, floor - u * .16); g.lineTo(bx - u * .14, by); g.lineTo(bx + u * .14, by); g.lineTo(bx + u * .26, floor - u * .16); });
    g.lineCap = 'round';
    stroke(g, C.white, u * .24, () => { g.moveTo(bx, by); g.lineTo(ex, ey); }); stroke(g, C.soft, u * .18, () => { g.moveTo(ex, ey); g.lineTo(tx, 0); });
    g.lineCap = 'butt';
    for (const [x, y, r] of [[bx, by, .17], [ex, ey, .15]]) { shape(g, C.ink, () => g.arc(x, y, u * r, 0, 7)); shape(g, C.gold, () => g.arc(x, y, u * r * .4, 0, 7)); }
    stroke(g, C.ink, u * .08, () => { g.moveTo(tx, -u * .16); g.lineTo(tx, u * .16); g.moveTo(tx, -u * .16); g.lineTo(tx - u * .26, -u * .16); g.moveTo(tx, u * .16); g.lineTo(tx - u * .26, u * .16); });
  }

  /* ---- 1. An aircraft lifts off, cruises over a landscape and lands on the same pad ---- */
  function plane(g, u, p, lift, thrust) { /* seen from the side and slightly above */
    const disc = (x, y, r, k, on) => {
      g.globalAlpha = .1 + .22 * on; shape(g, C.ink, () => g.ellipse(x * u, y * u, r * u, r * u * .2, 0, 0, 7)); g.globalAlpha = 1;
      const c = on > .02 ? Math.cos(TAU * p * k) : 1; stroke(g, C.ink, u * .022, () => { g.moveTo((x - r * c) * u, y * u); g.lineTo((x + r * c) * u, y * u); });
    };
    const poly = (fill, ...q) => shape(g, fill, () => q.forEach(([x, y], i) => i ? g.lineTo(x * u, y * u) : g.moveTo(x * u, y * u)));
    const boom = (x, y, k) => {
      shape(g, C.ink, () => g.roundRect((x - .5) * u, (y - .025) * u, u, u * .05, u * .025));
      for (const d of [-.44, .44]) { stroke(g, C.ink, u * .03, () => { g.moveTo((x + d) * u, y * u); g.lineTo((x + d) * u, (y - .09) * u); }); disc(x + d, y - .1, .25, k + (d > 0 ? 7 : 0), lift); }
    };
    poly(C.deep, [.3, -.13], [.02, -.13], [.14, -.52], [.28, -.52]); boom(.17, -.36, 211);                              /* far wing */
    poly(C.deep, [-.86, -.04], [-1.08, -.42], [-.92, -.42], [-.6, -.08]); poly(C.main, [-1.12, -.36], [-.98, -.36], [-.84, -.5], [-.94, -.5]); poly(C.main, [-1.12, -.36], [-.92, -.36], [-.98, -.26], [-1.12, -.26]);
    stroke(g, C.ink, u * .03, () => { g.moveTo(.5 * u, .1 * u); g.lineTo(.52 * u, .25 * u); g.moveTo(-.1 * u, .1 * u); g.lineTo(-.12 * u, .25 * u); });
    for (const x of [.52, -.12]) shape(g, C.ink, () => g.arc(x * u, .27 * u, .05 * u, 0, 7));
    shape(g, C.white, () => { g.moveTo(u, .03 * u); g.bezierCurveTo(.9 * u, -.12 * u, .66 * u, -.2 * u, .36 * u, -.2 * u); g.bezierCurveTo(-.1 * u, -.2 * u, -.5 * u, -.1 * u, -1.08 * u, -.06 * u); g.lineTo(-1.08 * u, 0); g.bezierCurveTo(-.5 * u, .12 * u, 0, .16 * u, .4 * u, .16 * u); g.bezierCurveTo(.74 * u, .16 * u, .95 * u, .12 * u, u, .03 * u); });
    shape(g, C.soft, () => { g.moveTo(u, .03 * u); g.bezierCurveTo(.5 * u, .07 * u, -.4 * u, .04 * u, -1.08 * u, -.02 * u); g.lineTo(-1.08 * u, 0); g.bezierCurveTo(-.5 * u, .12 * u, 0, .16 * u, .4 * u, .16 * u); g.bezierCurveTo(.74 * u, .16 * u, .95 * u, .12 * u, u, .03 * u); });
    shape(g, C.ink, () => { g.moveTo(.9 * u, -.055 * u); g.bezierCurveTo(.78 * u, -.15 * u, .62 * u, -.175 * u, .46 * u, -.18 * u); g.lineTo(.5 * u, -.05 * u); });
    poly(C.main, [.34, -.1], [-.02, -.1], [-.16, .36], [.06, .36]); poly(C.deep, [.02, -.1], [-.02, -.1], [-.16, .36], [-.11, .36]); boom(.05, .16, 197);     /* near wing */
    g.globalAlpha = .1 + .22 * thrust; shape(g, C.ink, () => g.ellipse(-1.1 * u, -.03 * u, u * .045, u * .24, 0, 0, 7)); g.globalAlpha = 1;
    const c = thrust > .02 ? Math.cos(TAU * p * 233) : 1; stroke(g, C.ink, u * .022, () => { g.moveTo(-1.1 * u, (-.03 - .24 * c) * u); g.lineTo(-1.1 * u, (-.03 + .24 * c) * u); });
  }
  function flight(g, w, h, p, box) {
    const sky = g.createLinearGradient(0, 0, 0, h); sky.addColorStop(0, '#a9c8f3'); sky.addColorStop(.75, C.page); g.fillStyle = sky; g.fillRect(0, 0, w, h);
    const ground = h * .86, run = q => { q = clamp((q - .24) / .6); const a = .3, v = 1 / (1 - a); return q < a ? v * q * q / (2 * a) : q > 1 - a ? 1 - v * (1 - q) ** 2 / (2 * a) : v * (q - a / 2); };
    const go = run(p), speed = clamp((run(p + .002) - run(p - .002)) / .004 / 2.38), u = Math.min(box.w * .19, h * .24), x0 = box.x + box.w * .5;
    shape(g, C.gold, () => g.arc(box.x + box.w * .86, w < 800 ? h * .09 : h * .24, u * .36, 0, 7));
    const layer = (rate, step, draw) => { const tile = step * Math.max(1, Math.ceil((w + 800) / step)), off = go * tile * rate; for (let x = -((off % tile) + tile) % tile; x < w + tile; x += tile) for (let i = 0; i < tile / step; i++) draw(x + i * step, i); };
    /* every layer moves a whole number of its own tiles, so the end meets the start */
    const cloud = (x, y, s) => { g.globalAlpha = .85; shape(g, C.white, () => { g.ellipse(x, y, 74 * s, 13 * s, 0, 0, 7); g.ellipse(x - 22 * s, y - 13 * s, 30 * s, 17 * s, 0, 0, 7); g.ellipse(x + 20 * s, y - 10 * s, 26 * s, 13 * s, 0, 0, 7); }); g.globalAlpha = 1; };
    layer(1, 520, (x, i) => cloud(x + 120 * (i % 2), h * (.16 + .13 * (i % 3)), .8 + .3 * (i % 2)));
    const hills = (rate, step, y, a, col) => layer(rate, step, x => shape(g, col, () => { g.moveTo(x - 1, h); g.lineTo(x - 1, y); g.bezierCurveTo(x + step * .25, y - a, x + step * .3, y - a, x + step * .5, y); g.bezierCurveTo(x + step * .7, y + a * .7, x + step * .75, y + a * .7, x + step + 1, y); g.lineTo(x + step + 1, h); }));
    hills(1, 900, h * .7, h * .09, '#bcd3f3'); hills(1, 640, h * .78, h * .07, '#8fb4ea');
    layer(2, 460, (x, i) => { /* wind turbines */
      const b = ground + 4, t = h * .25, y = b - t; stroke(g, C.white, 5, () => { g.moveTo(x + 300, b); g.lineTo(x + 300, y); });
      for (let k = 0; k < 3; k++) { const a = TAU * (k / 3 + p * 5 + i * .13); g.save(); g.translate(x + 300, y); g.rotate(a); shape(g, C.white, () => { g.moveTo(-3, 0); g.quadraticCurveTo(-7, -t * .16, 0, -t * .4); g.lineTo(3, 0); }); g.restore(); }
      shape(g, C.main, () => g.arc(x + 300, y, 5, 0, 7));
    });
    g.fillStyle = C.main; g.fillRect(0, ground, w, h);
    const tile = Math.max(w + 900, 2600), px = x0 - go * tile * 2; /* the pad, met again at the end of the loop */
    for (const x of [px, px + tile * 2]) { shape(g, C.ink, () => g.ellipse(x, ground + 14, u * 1.35, u * .1 + 4, 0, 0, 7)); shape(g, C.gold, () => g.ellipse(x, ground + 13, u * .7, u * .05 + 2, 0, 0, 7)); }
    layer(4, 230, (x, i) => { g.globalAlpha = .35; g.fillStyle = C.white; g.fillRect(x + 60, ground + h * .085, 70, 3); g.globalAlpha = 1; });
    const up = between(p, .06, .3) - between(p, .8, .97), y = ground + 8 - u * .32 - up * (ground - u * .3 - Math.max(h * .42, box.y + u * .75)) - Math.sin(TAU * p * 3) * up * 4;
    g.globalAlpha = .22 * (1 - up * .8); shape(g, C.ink, () => g.ellipse(x0, ground + 14, u * (1 - up * .3), u * .07, 0, 0, 7)); g.globalAlpha = 1;
    const lift = Math.max(0, 1 - between(p, .34, .46) - 0) + between(p, .68, .78), idle = Math.min(between(p, .0, .06), 1 - between(p, .96, 1));
    g.save(); g.translate(x0, y); g.rotate(-.07 * between(p, .22, .3) * (1 - between(p, .36, .46)) + .06 * between(p, .7, .76) * (1 - between(p, .8, .88))); plane(g, u, p, Math.min(1, lift) * idle, clamp(speed * 1.6)); g.restore();
  }

  /* ---- 2. One signal travels across the page and three machines follow it ---- */
  const rise = t => t <= 0 ? 0 : 1 - Math.exp(-3.2 * t) * (Math.cos(7 * t) + 3.2 / 7 * Math.sin(7 * t));
  const signal = s => { s = ((s % 1) + 1) % 1; const T = 5; return s < .5 ? rise(s * T) : 1 - rise((s - .5) * T); };
  function wave(g, w, h, p, box) {
    g.fillStyle = C.main; g.fillRect(0, 0, w, h);
    const narrow = w < 800, top = narrow ? box.y + 60 : h * .64, low = narrow ? h * .84 : h * .87, Y = v => low - v * (low - top) * .9, span = Math.max(w * .62, 420), at = x => signal(p - x / span), u = Math.min(w * .062, h * .13, 74) * (narrow ? 1.35 : 1);
    const want = x => (((p - x / span) % 1) + 1) % 1 < .5 ? 1 : 0;
    g.lineJoin = 'round'; stroke(g, C.gold, 3, () => { let o = null; for (let x = -4; x <= w + 4; x += 2) { const v = want(x); if (o === null) g.moveTo(x, Y(v)); else { if (v !== o) g.lineTo(x, Y(o)); g.lineTo(x, Y(v)); } o = v; } });
    stroke(g, C.white, 5, () => { for (let x = -4; x <= w + 4; x += 3) x < 0 ? g.moveTo(x, Y(at(x))) : g.lineTo(x, Y(at(x))); });
    const spots = narrow ? [.24, .74] : [.16, .5, .84];
    spots.forEach((f, i) => {
      const x = w * f, v = at(x), y = Y(v); g.save(); g.translate(x, y);
      if (i === 0) aircraft(g, u * 1.25, p * TAU * 5, C.white, C.soft, C.ink);
      else if (i === 1) { /* an electric motor whose shaft angle follows the signal */
        const r = u * .8; shape(g, C.ink, () => g.arc(0, 0, r, 0, 7)); for (let k = 0; k < 12; k++) { g.save(); g.rotate(k * TAU / 12); shape(g, C.soft, () => g.roundRect(-r * .1, -r * .92, r * .2, r * .34, 2)); g.restore(); }
        shape(g, C.white, () => g.arc(0, 0, r * .52, 0, 7)); g.save(); g.rotate(v * TAU * .75); for (let k = 0; k < 4; k++) { g.rotate(TAU / 4); shape(g, k === 3 ? C.gold : C.main, () => { g.arc(0, 0, r * .46, -.6, .6); g.arc(0, 0, r * .26, .6, -.6, true); }); } g.restore(); shape(g, C.ink, () => g.arc(0, 0, r * .13, 0, 7));
      } else arm(g, u * .8, h - y, h - top + u * .4);
      g.restore();
    });
  }

  /* ---- 3. A feedback loop: the error flows round until the machine reaches its target ---- */
  function loop(g, w, h, p, box) {
    g.fillStyle = C.page; g.fillRect(0, 0, w, h);
    const { x, y } = box, W = box.w, H = box.h, s = Math.min(W / 640, H / 330, 1.15), cx = x + W / 2, cy = y + H / 2, X = a => cx + a * s, Yy = b => cy + b * s;
    const v = signal(p), want = p < .5 ? 1 : 0, err = Math.abs(want - v), top = -52, bot = 108;
    const pipe = [[-310, top], [262, top], [262, bot], [-222, bot], [-222, top + 26]], len = pipe.slice(1).map((q, i) => Math.hypot(q[0] - pipe[i][0], q[1] - pipe[i][1])), all = len.reduce((a, b) => a + b);
    g.lineJoin = 'round'; stroke(g, C.soft, 12 * s, () => pipe.forEach(([a, b], i) => i ? g.lineTo(X(a), Yy(b)) : g.moveTo(X(a), Yy(b))));
    const n = 44; for (let i = 0; i < n; i++) { let d = ((i + p * 22) % n) / n * all, k = 0; while (d > len[k] && k < 3) d -= len[k++]; const a = pipe[k], b = pipe[k + 1], f = d / len[k];
      const back = k > 0; shape(g, back ? C.main : C.gold, () => g.arc(X(a[0] + (b[0] - a[0]) * f), Yy(a[1] + (b[1] - a[1]) * f), (back ? 3.4 : 2.2 + 6 * Math.sqrt(err)) * s, 0, 7)); }
    const word = (t, a, b, col = C.ink, size = 17) => { g.fillStyle = col; g.font = `600 ${Math.max(13, size * s)}px "Red Hat Text", sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, X(a), Yy(b)); };
    shape(g, C.ink, () => g.arc(X(-222), Yy(top), 26 * s, 0, 7)); word('+', -231, top - 1, C.white, 22); word('−', -214, top + 7, C.white, 22);
    shape(g, C.main, () => g.roundRect(X(-160), Yy(top - 44), 140 * s, 88 * s, 8 * s)); word('Controller', -90, top, C.white);
    shape(g, C.ink, () => g.roundRect(X(-70), Yy(bot - 26), 140 * s, 52 * s, 8 * s)); word('Sensor', 0, bot, C.white);
    const L = 40, R = 220, T = -150, B = 40; shape(g, C.white, () => g.roundRect(X(L), Yy(T), (R - L) * s, (B - T) * s, 8 * s)); stroke(g, C.main, 4 * s, () => g.roundRect(X(L), Yy(T), (R - L) * s, (B - T) * s, 8 * s));
    const yy = q => -12 - q * 78; g.save(); g.beginPath(); g.roundRect(X(L) + 2 * s, Yy(T) + 2 * s, (R - L - 4) * s, (B - T - 4) * s, 6 * s); g.clip();
    stroke(g, C.gold, 4 * s, () => { g.moveTo(X(L), Yy(yy(want))); g.lineTo(X(R), Yy(yy(want))); });
    g.translate(X(130), Yy(yy(v))); aircraft(g, 66 * s, p * TAU * 6, C.main, C.deep, C.ink); g.restore();
    word('Machine', 130, T - 18); word('Target', -290, top - 28); word('Error', -188, top - 44, C.ink, 15);
  }

  /* ---- 4. A swarm of points forms an aircraft, a motor, a robot arm and a response curve ---- */
  const N = 620, forms = (() => {
    const draws = [
      g => { g.fillRect(40, 143, 320, 0); g.beginPath(); g.ellipse(205, 150, 120, 17, 0, 0, 7); g.fill(); g.beginPath(); g.moveTo(232, 8); g.lineTo(262, 8); g.lineTo(272, 150); g.lineTo(262, 292); g.lineTo(232, 292); g.lineTo(212, 150); g.fill(); g.fillRect(70, 102, 24, 96); g.fillRect(60, 142, 60, 16); g.lineWidth = 9; for (const y of [54, 246]) { g.fillRect(170, y - 5, 150, 10); for (const x of [172, 318]) { g.beginPath(); g.arc(x, y, 30, 0, 7); g.stroke(); } } },
      g => { g.lineWidth = 20; g.beginPath(); g.arc(200, 150, 132, 0, 7); g.stroke(); for (let k = 0; k < 12; k++) { g.save(); g.translate(200, 150); g.rotate(k * TAU / 12); g.fillRect(-11, -126, 22, 40); g.restore(); } g.lineWidth = 26; for (let k = 0; k < 4; k++) { g.beginPath(); g.arc(200, 150, 56, k * TAU / 4 + .2, (k + 1) * TAU / 4 - .2); g.stroke(); } g.beginPath(); g.arc(200, 150, 18, 0, 7); g.fill(); },
      g => { g.lineCap = 'round'; g.fillRect(230, 268, 130, 24); g.beginPath(); g.moveTo(262, 268); g.lineTo(278, 232); g.lineTo(312, 232); g.lineTo(328, 268); g.fill(); g.lineWidth = 34; g.beginPath(); g.moveTo(295, 226); g.lineTo(238, 84); g.stroke(); g.lineWidth = 24; g.beginPath(); g.moveTo(238, 84); g.lineTo(104, 128); g.stroke(); g.lineWidth = 13; g.beginPath(); g.moveTo(94, 98); g.lineTo(94, 162); g.moveTo(94, 98); g.lineTo(52, 106); g.moveTo(94, 162); g.lineTo(52, 164); g.stroke(); g.beginPath(); g.arc(238, 84, 27, 0, 7); g.arc(295, 226, 27, 0, 7); g.fill(); },
      g => { g.lineWidth = 8; g.beginPath(); g.moveTo(24, 12); g.lineTo(24, 276); g.lineTo(384, 276); g.stroke(); g.lineWidth = 22; g.lineJoin = 'round'; g.beginPath(); for (let i = 0; i <= 160; i++) { const t = i / 160; g.lineTo(40 + t * 336, 254 - rise(t * 2.4) * 146); } g.stroke(); }
    ];
    const rnd = seeded(7), out = draws.map(d => {
      const c = document.createElement('canvas'); c.width = 400; c.height = 300; const g = c.getContext('2d', { willReadFrequently: true }); d(g); const a = g.getImageData(0, 0, 400, 300).data;
      let pts = [], gap = 14; do { pts = []; gap -= .1; for (let r = 0, y = gap / 2; y < 300; y += gap * .866, r++) for (let x = (r % 2) * gap / 2; x < 400; x += gap) if (a[((y | 0) * 400 + (x | 0)) * 4 + 3] > 120) pts.push([x - 200, y - 150]); } while (pts.length < N && gap > 3);
      while (pts.length > N) pts.splice(rnd() * pts.length | 0, 1); pts.gap = gap; return pts;
    });
    for (let k = 1; k < out.length; k++) { /* pair each point with one that lies roughly in the same direction */
      const key = q => Math.atan2(q[1], q[0]), a = out[k - 1].map((q, i) => [key(q), i]).sort((m, n) => m[0] - n[0]), b = [...out[k]].sort((m, n) => key(m) - key(n)), r = []; a.forEach(([, i], j) => r[i] = b[j]); r.gap = out[k].gap; out[k] = r;
    }
    return out;
  })();
  const jit = (() => { const r = seeded(99); return Array.from({ length: N }, () => [r(), r(), r()]); })();
  function swarm(g, w, h, p, box) {
    g.fillStyle = C.main; g.fillRect(0, 0, w, h);
    const s = Math.min(box.w / 440, box.h / 330), cx = box.x + box.w / 2, cy = box.y + box.h / 2, k = Math.floor(p * 4) % 4, f = p * 4 % 1, A = forms[k], B = forms[(k + 1) % 4];
    for (const gold of [false, true]) { g.fillStyle = gold ? C.gold : C.white; g.beginPath();
      for (let i = 0; i < N; i++) { if ((i % 11 === 0) !== gold) continue;
        const [a, b, c] = jit[i], m = ease((f - .5 - a * .16) / .34), arc = Math.sin(Math.PI * m), dx = B[i][0] - A[i][0], dy = B[i][1] - A[i][1], q = TAU * (p * 6 + b);
        const x = A[i][0] + dx * m - dy * arc * .32 + (c - .5) * 90 * arc + Math.cos(q) * 1.1, y = A[i][1] + dy * m + dx * arc * .32 + (b - .5) * 90 * arc + Math.sin(q) * 1.1, r = (gold ? 1.25 : 1) * Math.min(3.1, .43 * (A.gap + (B.gap - A.gap) * m)) * s * (1 - .25 * arc);
        g.moveTo(cx + x * s + r, cy + y * s); g.arc(cx + x * s, cy + y * s, r, 0, 7); }
      g.fill(); }
  }

  /* ---- 5. The paths of a stable system: wherever it starts, it settles into one of two resting points ---- */
  const paths = (() => {
    const f = ([x, v]) => [v, x - x * x * x - .32 * v], out = [], M = 300;
    for (let i = 0; i < 84; i++) { const a = i / 84 * TAU; let q = [2.35 * Math.cos(a), 2.1 * Math.sin(a)]; const line = [q];
      for (let n = 0; n < M; n++) { for (let j = 0; j < 4; j++) { const d = .016, k1 = f(q), k2 = f([q[0] + d / 2 * k1[0], q[1] + d / 2 * k1[1]]), k3 = f([q[0] + d / 2 * k2[0], q[1] + d / 2 * k2[1]]), k4 = f([q[0] + d * k3[0], q[1] + d * k3[1]]); q = [0, 1].map(c => q[c] + d / 6 * (k1[c] + 2 * k2[c] + 2 * k3[c] + k4[c])); } line.push(q); }
      out.push(line); }
    return out;
  })();
  function settle(g, w, h, p, box) {
    g.fillStyle = C.ink; g.fillRect(0, 0, w, h);
    const s = Math.min(box.w / 4.5, box.h / 3.7), cx = box.x + box.w / 2, cy = box.y + box.h / 2, X = q => cx + q[0] * s, Y = q => cy - q[1] * s;
    g.globalAlpha = .3; stroke(g, C.main, 1, () => paths.forEach(l => l.forEach((q, n) => n ? g.lineTo(X(q), Y(q)) : g.moveTo(X(q), Y(q))))); g.globalAlpha = 1; g.lineCap = 'round';
    paths.forEach((l, i) => { for (const o of [0, .5]) { const t = (p * 2 + i * .382 + o) % 1, e = t * 300, col = l[300][0] > 0 ? C.soft : C.gold;
      const on = e => { e = clamp(e, 0, 299.99); const n = Math.floor(e), f = e - n; return [l[n][0] + (l[n + 1][0] - l[n][0]) * f, l[n][1] + (l[n + 1][1] - l[n][1]) * f]; };
      for (let k = 0; k < 5; k++) { g.globalAlpha = (k + 1) / 5 * Math.min(1, t * 8, (1 - t) * 5); stroke(g, col, 2.6, () => { for (let j = 0; j <= 4; j++) { const q = on(e - 26 + (k * 4 + j) * 1.3); j ? g.lineTo(X(q), Y(q)) : g.moveTo(X(q), Y(q)); } }); } } });
    g.globalAlpha = 1; g.lineCap = 'butt'; for (const [c, col] of [[-1, C.gold], [1, C.soft]]) { const r = s * (.05 + .012 * Math.sin(TAU * p * 6)); g.globalAlpha = .25; shape(g, col, () => g.arc(X([c, 0]), Y([0, 0]), r * 2.4, 0, 7)); g.globalAlpha = 1; shape(g, col, () => g.arc(X([c, 0]), Y([0, 0]), r, 0, 7)); }
  }

  const LOOPS = { flight: [flight, 20], wave: [wave, 8], loop: [loop, 8], swarm: [swarm, 18], settle: [settle, 16] }; /* seconds per loop */

  /* ---- playing them ---- */
  const fit = c => { const d = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight; if (c.width !== Math.round(w * d) || c.height !== Math.round(h * d)) { c.width = Math.round(w * d); c.height = Math.round(h * d); } const g = c.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.globalAlpha = 1; g.clearRect(0, 0, w, h); return [g, w, h]; };
  const room = (w, h) => w < 800 ? { x: 16, y: h - Math.min(h * .52, w * .8) - 8, w: w - 32, h: Math.min(h * .52, w * .8) - 16 } : { x: w * .47, y: 28, w: w * .5, h: h - 56 };
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let playing = !calm;
  const all = [...document.querySelectorAll('canvas[data-loop]')].map(c => ({ c, run: LOOPS[c.dataset.loop], seen: false }));
  const paint = (o, now) => { const [g, w, h] = fit(o.c), [draw, secs] = o.run; g.save(); draw(g, w, h, now / 1000 / secs % 1, room(w, h)); g.restore(); };
  all.forEach(({ c }) => c.parentElement.classList.add(c.dataset.loop)); /* style.css gives each picture its own text colour and position */
  let clock = 5200, last = 0, id = 0;
  const tick = now => { id = 0; clock += Math.min(60, now - last); last = now; all.forEach(o => o.seen && paint(o, clock)); if (playing && all.some(o => o.seen)) id = requestAnimationFrame(tick); };
  const go = () => { if (playing && !id) { last = performance.now(); id = requestAnimationFrame(tick); } };
  const io = new IntersectionObserver(es => { es.forEach(e => all.find(o => o.c === e.target).seen = e.isIntersecting); go(); }), ro = new ResizeObserver(() => all.forEach(o => paint(o, clock)));
  all.forEach(o => { io.observe(o.c); ro.observe(o.c); paint(o, clock); });
  const pause = document.getElementById('pause');
  if (pause) { const label = () => pause.textContent = playing ? 'Pause' : 'Play'; label(); pause.addEventListener('click', () => { playing = !playing; label(); go(); }); }
  window.showLoopAt = (name, p) => { playing = false; const o = all.find(o => o.c.dataset.loop === name); paint(o, p * 1000 * o.run[1]); return o.c; }; /* one still frame */

  /* ---- 1 kg, 25 kg and 400 kg on the Research page, sized by the cube root of mass ---- */
  const ladder = document.getElementById('ladder');
  if (ladder) {
    const draw = () => {
      const [g, w, h] = fit(ladder), parts = innerWidth <= 600 ? [1, 1, 2.2] : [1, 1.6, 4], gap = 16, one = (w - 2 * gap) / parts.reduce((a, b) => a + b);
      const big = Math.min(one * parts[2] / 2.4, h / 1.02); let x = 0;
      [1, 25, 400].forEach((kg, i) => { const u = big * Math.cbrt(kg / 400); g.save(); g.translate(x + 1.2 * u, h - u * .4); aircraft(g, u, 1.1, C.main, C.deep, C.ink); g.restore(); x += one * parts[i] + gap; });
    };
    const lo = new ResizeObserver(draw); lo.observe(ladder);
  }
}
