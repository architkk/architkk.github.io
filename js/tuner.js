/* The "Tune a controller" exercise: a PID controller holding a mass with drag, x'' = u - 0.6x' - load. */
{
  const $ = id => document.getElementById(id), svg = $('plot'), END = 12, HIT = 7;
  const sets = { gentle: [1, 0, 1, 'Too gentle'], jumpy: [16, 0, .8, 'Too eager'], offset: [9, 0, 5, 'No memory'], good: [18, 4, 7, 'Well tuned'] };
  const notes = {
    gentle: 'The correction is weak, so the response drifts in slowly, and the load that arrives at 7 seconds pushes it far off target.',
    jumpy: 'Strong proportional action with little damping. It arrives fast and then rings around the target.',
    offset: 'Quick and calm, but after the load arrives it settles below the target. Proportional action needs an error to push against.',
    good: 'The integral term remembers past error, so the offset after the load fades away. A small overshoot is the price, and the derivative term keeps the motion calm.',
    own: 'Your own tuning. Watch how each term changes the rise, the ringing and the recovery after the load arrives.'
  };
  const run = (P, I, D) => {
    const dt = .002, out = []; let x = 0, v = 0, s = 0, wild = false;
    for (let n = 0; n <= END / dt; n++) {
      const t = n * dt, e = 1 - x; if (n % 10 === 0) out.push([t, x]);
      s += e * dt; v += (P * e + I * s - D * v - .6 * v - (t >= HIT ? 2 : 0)) * dt; x += v * dt;
      if (Math.abs(x) > 50) { wild = true; break; }
    }
    return [out, wild];
  };
  const draw = () => {
    const g = ['p', 'i', 'd'].map(k => +$(k).value); ['p', 'i', 'd'].forEach((k, n) => $(k + 'v').textContent = g[n].toFixed(1));
    const which = Object.keys(sets).find(k => sets[k].slice(0, 3).every((v, n) => v === g[n])) || 'own';
    document.querySelectorAll('[data-set]').forEach(b => b.setAttribute('aria-pressed', b.dataset.set === which)); $('note').textContent = notes[which];
    const [pts, wild] = run(...g), W = svg.clientWidth, H = svg.clientHeight, L = 40, R = 14, T = 18, B = 38;
    const X = t => L + t / END * (W - L - R), Y = v => T + (2 - v) / 2.5 * (H - T - B);
    const unstable = wild || g[1] > (g[2] + .6) * g[0];
    const before = pts.filter(p => p[0] < HIT), peak = Math.max(...before.map(p => p[1])), late = before.filter(p => Math.abs(p[1] - 1) > .05).pop(), end = pts[pts.length - 1][1];
    $('over').textContent = unstable ? 'Unstable' : Math.max(0, (peak - 1) * 100).toFixed(0) + '%';
    $('settle').textContent = unstable ? 'Never' : late && late[0] > HIT - .1 ? 'Over 7 s' : (late ? late[0] : 0).toFixed(1) + ' s';
    $('left').textContent = unstable ? 'Grows' : Math.abs((1 - end) * 100).toFixed(0) + '%';
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    svg.innerHTML = `<defs><clipPath id="area"><rect x="${L}" y="${T - 6}" width="${W - L - R}" height="${H - T - B + 6}"/></clipPath></defs>` +
      `<rect x="${X(HIT)}" y="${T - 6}" width="${W - R - X(HIT)}" height="${H - T - B + 6}" fill="#F5F8FC"/>` +
      [0, 1, 2].map(v => `<path d="M${L} ${Y(v)}H${W - R}" stroke="#d5e0f0"/><text x="${L - 10}" y="${Y(v) + 5}" text-anchor="end" fill="#45587A">${v}</text>`).join('') +
      [0, 3, 6, 9, 12].map(t => `<text x="${X(t)}" y="${H - 14}" text-anchor="${t === 12 ? 'end' : 'middle'}" fill="#45587A">${t} s</text>`).join('') +
      `<path d="M${L} ${Y(1)}H${W - R}" stroke="#F2B441" stroke-width="4"/><path clip-path="url(#area)" d="M${pts.map(p => X(p[0]).toFixed(1) + ' ' + Y(Math.max(-9, Math.min(9, p[1]))).toFixed(1)).join('L')}" fill="none" stroke="#1F5FD0" stroke-width="3.5" stroke-linejoin="round"/>` +
      `<text x="${X(HIT) + 8}" y="${T + 10}" fill="#0B1F3A">Load arrives</text>`;
  };
  $('presets').innerHTML = Object.entries(sets).map(([k, v]) => `<button type="button" data-set="${k}">${v[3]}</button>`).join('');
  const choose = k => { ['p', 'i', 'd'].forEach((id, n) => $(id).value = sets[k][n]); draw(); };
  document.querySelectorAll('[data-set]').forEach(b => b.addEventListener('click', () => choose(b.dataset.set)));
  ['p', 'i', 'd'].forEach(k => $(k).addEventListener('input', draw));
  const ro = new ResizeObserver(draw); ro.observe(svg); choose('jumpy');
}
