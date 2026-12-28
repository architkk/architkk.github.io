/* Three interactive lessons for the Tutorials page: sliding mode control, visual servoing and physics-informed learning.
   Each runs a small simulation in the browser every time a slider moves. Nothing is pre-recorded. */
{
  const BLUE = '#1F5FD0', GOLD = '#F2B441', INK = '#0B1F3A', QUIET = '#45587A', LINE = '#d5e0f0', PALE = '#8fb2e8';
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const path = pts => 'M' + pts.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  const text = (x, y, s, at = 'start', col = QUIET) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${at}" fill="${col}">${s}</text>`;
  /* the same "random" numbers every time, so that only the sliders change the picture */
  const noise = seed => { const r = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; return () => Math.sqrt(-2 * Math.log(r())) * Math.cos(6.2832 * r()); };
  const solve = (A, b) => { /* Gaussian elimination */
    const n = b.length; A = A.map((r, i) => [...r, b[i]]);
    for (let i = 0; i < n; i++) {
      let m = i; for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[m][i])) m = k;
      [A[i], A[m]] = [A[m], A[i]];
      for (let k = i + 1; k < n; k++) { const f = A[k][i] / A[i][i]; for (let j = i; j <= n; j++) A[k][j] -= f * A[i][j]; }
    }
    const x = Array(n); for (let i = n - 1; i >= 0; i--) { x[i] = A[i][n]; for (let j = i + 1; j < n; j++) x[i] -= A[i][j] * x[j]; x[i] /= A[i][i]; } return x;
  };
  let clips = 0;
  /* one set of axes inside a box: returns the scales and a function that wraps curves so they stay inside it */
  const axes = (b, xr, yr, xt, yt, title) => {
    const L = b.x + 42, R = b.x + b.w - 14, T = b.y + 34, B = b.y + b.h - 30, id = 'lesson-clip-' + ++clips;
    const X = v => L + (v - xr[0]) / (xr[1] - xr[0]) * (R - L), Y = v => B - (v - yr[0]) / (yr[1] - yr[0]) * (B - T);
    return { X, Y, L, R, T, B, inside: s => `<g clip-path="url(#${id})">${s}</g>`,
      frame: `<defs><clipPath id="${id}"><rect x="${L}" y="${T}" width="${R - L}" height="${B - T}"/></clipPath></defs>` + text(b.x + 14, b.y + 21, title, 'start', INK) +
        yt.map(v => `<path d="M${L} ${Y(v)}H${R}" stroke="${LINE}"/>` + text(L - 8, Y(v) + 5, v, 'end')).join('') + xt.map(v => text(X(v), B + 20, v, 'middle')).join('') };
  };
  /* two boxes side by side, or one above the other on a phone */
  const halves = (W, H) => W < 560 ? [{ x: 0, y: 0, w: W, h: H / 2 }, { x: 0, y: H / 2, w: W, h: H / 2 }] : [{ x: 0, y: 0, w: W / 2, h: H }, { x: W / 2, y: 0, w: W / 2, h: H }];

  const lessons = {
    /* A mass pushed by an unknown force: x'' = u + D sin(1.5t). Sliding variable s = x' + 1.5x, u = -1.5x' - K sat(s / smoothing), updated 50 times a second. */
    sliding: {
      label: 'Left: speed against position, with the sliding line. Right: the control force over time.',
      sliders: [['K', 'Switching gain', 0, 6, .1], ['D', 'Unknown push', 0, 4, .1], ['F', 'Smoothing near the line', 0, .5, .01]],
      presets: { 'Too weak': [1.2, 2, .05], 'Chattering': [4, 2, 0], 'Smoothed': [4, 2, .15] }, start: 'Chattering',
      run([K, D, F], W, H) {
        const c = 1.5, dt = .002, T = 10, tr = [], us = []; let x = 1, v = 0, u = 0, flips = 0, last = 0, reach = null, worst = 0;
        for (let n = 0; n <= T / dt; n++) {
          const t = n * dt, s = v + c * x;
          if (n % 10 === 0) { u = -c * v - K * (F > 0 ? clamp(s / F, -1, 1) : Math.sign(s)); us.push([t, u]); const g = Math.sign(us.length > 1 ? u - us[us.length - 2][1] : 0); if (t > 5 && g && last && g !== last && Math.abs(u - us[us.length - 2][1]) > .5) flips++; if (g) last = g; }
          if (n % 5 === 0) tr.push([x, v]);
          if (reach === null && Math.abs(s) < Math.max(F, .06)) reach = t; if (t > 7) worst = Math.max(worst, Math.abs(x));
          v += (u + D * Math.sin(1.5 * t)) * dt; x += v * dt;
        }
        const [a, b] = halves(W, H), p = axes(a, [-1.2, 1.2], [-1.8, 1.8], [-1, 0, 1], [-1, 0, 1], 'Speed against position'), q = axes(b, [0, T], [-7, 7], [0, 5, 10], [-5, 0, 5], 'Control force against time, s');
        const svg = p.frame + p.inside(`<path d="${path([[-1.2, 1.8], [1.2, -1.8]].map(z => [p.X(z[0]), p.Y(z[1])]))}" stroke="${GOLD}" stroke-width="4"/><path d="${path(tr.map(z => [p.X(z[0]), p.Y(z[1])]))}" fill="none" stroke="${BLUE}" stroke-width="2.5"/><circle cx="${p.X(1)}" cy="${p.Y(0)}" r="6" fill="${INK}"/>`) + text(p.X(1), p.Y(0) - 12, 'start', 'middle', INK) +
          q.frame + q.inside(`<path d="${path(us.map(z => [q.X(z[0]), q.Y(z[1])]))}" fill="none" stroke="${BLUE}" stroke-width="1.8"/>`);
        const holds = K > D, note = !holds ? 'The gain is smaller than the push, so the controller cannot hold the state on the line. Raise the gain above the push.'
          : flips > 60 ? 'The state reaches the line and slides to the target although the controller never measures the push. The price is chattering: the force switches rapidly, which wears real motors.'
            : F > .3 ? 'The force is smooth, but the wide smoothing layer lets the push move the mass. Smoothness is traded for accuracy.'
              : 'The force is now smooth and the error stays small. Super-twisting controllers aim for the same calm without giving up accuracy.';
        return { svg, note, read: [[reach === null ? 'Never' : reach.toFixed(1) + ' s', 'to first reach the line'], [worst.toFixed(worst < .1 ? 3 : 2), 'largest error after 7 s'], [Math.round(flips / 5), 'force reversals a second']] };
      }
    },
    /* Image-based visual servoing of four points on the ground by a camera with 4 degrees of freedom, 10 images a second and one image of delay. */
    servoing: {
      label: 'Left: the camera image, with four points moving to their targets. Right: the image error over time.',
      sliders: [['G', 'Control gain', .2, 4, .1], ['Z', 'Depth guess, times the true depth', .2, 3, .1], ['N', 'Image noise', 0, 1, .05]],
      presets: { 'Good guess': [1, 1, .1], 'Guess too small': [1, .2, .1], 'Guess too large': [3.4, 3, .1], 'Noisy image': [2.5, 1, 1] }, start: 'Good guess',
      run([G, Zr, N], W, H) {
        const dt = .1, T = 8, g = noise(11), P = [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]], goal = P.map(p => [p[0] / 2, p[1] / 2]);
        let cx = .75, cy = -.55, h = 3.2, yaw = .7, wait = [0, 0, 0, 0], seen = true; const tr = P.map(() => []), er = [];
        const look = () => P.map(p => { const a = p[0] - cx, b = p[1] - cy, C = Math.cos(yaw), S = Math.sin(yaw); return [(C * a + S * b) / h, (-S * a + C * b) / h]; });
        for (let n = 0; n <= T / dt; n++) {
          const now = look(); now.forEach((s, i) => { tr[i].push(s); if (Math.abs(s[0]) > .62 || Math.abs(s[1]) > .62) seen = false; });
          er.push([n * dt, 400 * Math.sqrt(now.reduce((a, s, i) => a + (s[0] - goal[i][0]) ** 2 + (s[1] - goal[i][1]) ** 2, 0) / 4)]);
          const A = Array.from({ length: 4 }, () => [0, 0, 0, 0]), b = [0, 0, 0, 0], Z = h * Zr;
          now.forEach((s, i) => { const x = s[0] + g() * N * .012, y = s[1] + g() * N * .012;
            for (const [r, e] of [[[-1 / Z, 0, x / Z, y], x - goal[i][0]], [[0, -1 / Z, y / Z, -x], y - goal[i][1]]]) for (let j = 0; j < 4; j++) { b[j] += r[j] * e; for (let k = 0; k < 4; k++) A[j][k] += r[j] * r[k]; } });
          const u = wait; wait = solve(A, b).map((z, i) => clamp(-G * z, i === 3 ? -4 : -5, i === 3 ? 4 : 5));
          for (let k = 0; k < 10; k++) { const C = Math.cos(yaw), S = Math.sin(yaw), d = dt / 10; cx += (C * u[0] - S * u[1]) * d; cy += (S * u[0] + C * u[1]) * d; h = clamp(h - u[2] * d, .4, 9); yaw += u[3] * d; }
        }
        const [a, b] = halves(W, H), side = Math.min(a.w - 40, a.h - 52), ox = a.x + (a.w - side) / 2, oy = a.y + 36, X = v => ox + (v + .62) / 1.24 * side, Y = v => oy + (v + .62) / 1.24 * side, id = 'lesson-clip-' + ++clips;
        const q = axes(b, [0, T], [0, 200], [0, 2, 4, 6, 8], [0, 100, 200], 'Image error in pixels against time, s');
        const svg = text(a.x + 14, a.y + 21, 'What the camera sees', 'start', INK) + `<defs><clipPath id="${id}"><rect x="${ox}" y="${oy}" width="${side}" height="${side}"/></clipPath></defs><rect x="${ox}" y="${oy}" width="${side}" height="${side}" fill="#F5F8FC" stroke="${INK}" stroke-width="2"/><g clip-path="url(#${id})">` +
          goal.map(s => `<rect x="${X(s[0]) - 8}" y="${Y(s[1]) - 8}" width="16" height="16" fill="none" stroke="${GOLD}" stroke-width="4"/>`).join('') +
          tr.map(l => `<path d="${path(l.map(s => [X(s[0]), Y(s[1])]))}" fill="none" stroke="${PALE}" stroke-width="2"/><circle cx="${X(l[0][0])}" cy="${Y(l[0][1])}" r="4" fill="${INK}"/><circle cx="${X(l[l.length - 1][0])}" cy="${Y(l[l.length - 1][1])}" r="6" fill="${BLUE}"/>`).join('') + '</g>' +
          q.frame + q.inside(`<path d="${path(er.map(z => [q.X(z[0]), q.Y(Math.min(z[1], 1e4))]))}" fill="none" stroke="${BLUE}" stroke-width="3"/>`);
        const late = er.filter(e => e[1] > 8).pop(), end = er.slice(-20).reduce((m, e) => m + e[1], 0) / 20, settled = late && late[0] < T - .3;
        const note = !seen || end > 40 && G * Zr > 3 ? 'The camera overreacts. A depth guess that is too large multiplies the motion, and one image of delay is enough to make it swing or lose the target.'
          : end > 8 && G * Zr < 1 ? 'The points head the right way, but the camera moves too little for each pixel of error, so the approach is slow. The depth guess acts like a hidden change of gain.'
            : N > .5 ? 'With a high gain, the noise in every image is passed on to the motion, and the points tremble around their targets.'
              : 'The four points move to their targets using image measurements alone. A single camera cannot measure depth directly, so try changing the guess.';
        return { svg, note, read: [[settled ? late[0].toFixed(1) + ' s' : 'Over 8 s', 'to settle within 8 pixels'], [Math.round(end) + ' px', 'average error at the end'], [seen ? 'Yes' : 'No', 'target stays in view']] };
      }
    },
    /* Fitting a smooth model to a damped oscillator, x'' + 0.5x' + kx = 0. Loss = data error + weight x (equation residual). The model is a sum of bumps, so the best fit is found exactly. */
    physics: {
      label: 'The true motion, the measurements, and the motion learned by the model, over ten seconds.',
      sliders: [['M', 'Measurements', 3, 30, 1], ['P', 'Weight on the physics', 0, 10, .1], ['E', 'Error in the assumed stiffness, %', -40, 40, 1]],
      presets: { 'Data only': [12, 0, 0], 'Data and physics': [12, 6, 0], 'Wrong physics': [12, 6, 30] }, start: 'Data only',
      run([M, Pw, E], W, H) {
        const k = 4, c = .5, w = Math.sqrt(k - c * c / 4), real = t => Math.exp(-c * t / 2) * Math.cos(w * t), T = 10, SEEN = 4, g = noise(5);
        const J = 34, sd = .45, ctr = Array.from({ length: J }, (_, j) => -.5 + j * 11 / (J - 1)), kk = k * (1 + E / 100), lam = Pw > 0 ? 10 ** (Pw / 2 - 4) : 0;
        const bump = (t, j) => Math.exp(-(((t - ctr[j]) / sd) ** 2) / 2), eq = (t, j) => { const z = (t - ctr[j]) / sd, f = bump(t, j); return f * ((z * z - 1) / sd ** 2 - c * z / sd + kk); };
        const A = Array.from({ length: J }, (_, i) => Array.from({ length: J }, (_, j) => i === j ? 1e-5 : 0)), b = Array(J).fill(0), all = Array.from({ length: 30 }, () => g() * .07);
        const data = Array.from({ length: M }, (_, i) => { const t = .1 + (SEEN - .2) * i / (M - 1); return [t, real(t) + all[i]]; });
        const add = (row, y, wt) => { for (let i = 0; i < J; i++) { b[i] += wt * row[i] * y; for (let j = 0; j < J; j++) A[i][j] += wt * row[i] * row[j]; } };
        data.forEach(d => add(ctr.map((_, j) => bump(d[0], j)), d[1], 1 / M)); if (lam) for (let n = 0; n <= 100; n++) add(ctr.map((_, j) => eq(n / 10, j)), 0, lam / 101);
        const co = solve(A, b), fit = t => co.reduce((s, a, j) => s + a * bump(t, j), 0), grid = Array.from({ length: 201 }, (_, n) => n / 20);
        const rms = l => Math.sqrt(l.reduce((s, t) => s + (fit(t) - real(t)) ** 2, 0) / l.length), near = rms(grid.filter(t => t <= SEEN)), far = rms(grid.filter(t => t > SEEN));
        const q = axes({ x: 0, y: 0, w: W, h: H }, [0, T], [-1.5, 1.5], [0, 2, 4, 6, 8, 10], [-1, 0, 1], 'Position against time, s');
        const svg = `<rect x="${q.X(SEEN)}" y="${q.T}" width="${q.R - q.X(SEEN)}" height="${q.B - q.T}" fill="#F5F8FC"/>` + q.frame + q.inside(`<path d="${path(grid.map(t => [q.X(t), q.Y(real(t))]))}" fill="none" stroke="${GOLD}" stroke-width="5"/><path d="${path(grid.map(t => [q.X(t), q.Y(clamp(fit(t), -9, 9))]))}" fill="none" stroke="${BLUE}" stroke-width="3"/>` + data.map(d => `<circle cx="${q.X(d[0])}" cy="${q.Y(d[1])}" r="5" fill="${INK}"/>`).join('')) + text(q.X(SEEN) + 8, q.T + 16, 'No measurements here', 'start', INK);
        const note = !lam ? 'The model follows the measurements, but it has learned nothing about what happens after them.'
          : Math.abs(E) > 8 ? 'The assumed equation is wrong, so the model drifts out of step once the measurements end. Physics helps only as far as it is right, which is why uncertainty matters.'
            : far < .12 ? 'The same few measurements, plus the equation of motion, are enough to predict well beyond the data.'
              : 'The equation is starting to guide the model. Give it more weight, or a few more measurements.';
        return { svg, note, read: [[near.toFixed(2), 'error where there is data'], [far.toFixed(2), 'error beyond the data'], [M, 'measurements used']] };
      }
    }
  };

  for (const box of document.querySelectorAll('[data-lesson]')) {
    const name = box.dataset.lesson, L = lessons[name], ids = L.sliders.map(s => `${name}-${s[0]}`);
    box.innerHTML = `<div><div class="presets">${Object.keys(L.presets).map(p => `<button type="button" data-preset="${p}">${p}</button>`).join('')}</div>` +
      L.sliders.map((s, i) => `<label for="${ids[i]}"><span>${s[1]}</span><output for="${ids[i]}"></output></label><input id="${ids[i]}" type="range" min="${s[2]}" max="${s[3]}" step="${s[4]}">`).join('') +
      `<p class="note" role="status"></p></div><div><svg class="plot${name === 'physics' ? '' : ' pair'}" role="img" aria-label="${L.label}"></svg><div class="readout"></div></div>`;
    const svg = box.querySelector('svg'), ins = [...box.querySelectorAll('input')], outs = box.querySelectorAll('output'), btns = [...box.querySelectorAll('[data-preset]')];
    const draw = () => {
      const v = ins.map(i => +i.value), W = svg.clientWidth, H = svg.clientHeight; if (!W) return;
      v.forEach((n, i) => { const st = String(L.sliders[i][4]); outs[i].textContent = n.toFixed(st.includes('.') ? st.split('.')[1].length : 0); });
      btns.forEach(b => b.setAttribute('aria-pressed', L.presets[b.dataset.preset].every((n, i) => n === v[i])));
      const r = L.run(v, W, H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = r.svg;
      box.querySelector('.note').textContent = r.note; box.querySelector('.readout').innerHTML = r.read.map(x => `<p><strong>${x[0]}</strong>${x[1]}</p>`).join('');
    };
    const choose = p => { L.presets[p].forEach((n, i) => ins[i].value = n); draw(); };
    btns.forEach(b => b.addEventListener('click', () => choose(b.dataset.preset))); ins.forEach(i => i.addEventListener('input', draw));
    choose(L.start); new ResizeObserver(draw).observe(svg);
  }
}
