/* The small drawings used on the Research and Tutorials pages.
   Any element with data-fig="learning" (or vision, robust, agents, fault, pid) gets that drawing. */
{
  const ink = '#0B1F3A', main = '#1F5FD0', gold = '#F2B441', grey = '#7f97bd';
  const line = (d, c, w = 3, x = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const dot = (x, y, r, c, s = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${s}" stroke-width="2.5"/>`;
  const word = (x, y, t, a = 'start') => `<text x="${x}" y="${y}" fill="${ink}" text-anchor="${a}">${t}</text>`;
  const rotor = (x, y, on = true) => on
    ? `<circle cx="${x}" cy="${y}" r="21" fill="${main}" fill-opacity=".18" stroke="${main}" stroke-width="2.5"/>` + dot(x, y, 4, ink)
    : `<circle cx="${x}" cy="${y}" r="21" fill="none" stroke="${grey}" stroke-width="2.5" stroke-dasharray="5 5"/>` + line(`M${x - 8} ${y - 8}l16 16M${x + 8} ${y - 8}l-16 16`, ink, 3);
  const polar = (a, r) => [160 + r * Math.cos(a * Math.PI / 180), 98 + r * Math.sin(a * Math.PI / 180)];

  const FIG = {
    learning: () => line('M30 20V172H300', grey, 2) +
      line('M36 150C52 60 66 170 88 118S112 40 138 96S170 20 196 62S240 100 290 24', grey, 2, 'stroke-dasharray="4 6"') +
      line('M36 152C90 128 118 92 160 72S240 48 294 44', main, 4) +
      [[46, 138], [88, 120], [136, 94], [160, 64], [196, 63], [244, 52], [276, 38]].map(p => dot(...p, 5, gold, ink)).join('') +
      word(294, 112, 'data and physics', 'end') + word(296, 20, 'data alone', 'end') + word(300, 190, 'time', 'end'),
    vision: () => `<rect x="42" y="14" width="236" height="164" rx="6" fill="#fff" stroke="${ink}" stroke-width="3"/>` +
      [[128, 60, 74, 88], [214, 60, 142, 74], [214, 138, 152, 146], [128, 138, 82, 154]].map(([a, b, c, d]) =>
        `<rect x="${a - 8}" y="${b - 8}" width="16" height="16" fill="none" stroke="${gold}" stroke-width="4"/>` +
        line(`M${c} ${d}L${a} ${b}`, main, 2, 'stroke-dasharray="4 5"') + dot(c, d, 6, main)).join('') +
      word(56, 36, 'camera image') + word(228, 64, 'target') + word(54, 118, 'now'),
    robust: () => line('M30 100H298M160 14V188', grey, 2) + line('M66 24L254 176', gold, 4) +
      line('M284 40C240 26 176 30 122 58L116 72L130 74L128 82L142 82L140 90L152 90L152 96L160 100', main, 4) + dot(160, 100, 6, ink) +
      word(298, 118, 'error', 'end') + word(168, 186, 'error rate') + word(232, 142, 'sliding surface') + word(290, 60, 'start', 'end'),
    agents: () => {
      const p = [0, 60, 120, 180, 240, 300].map(a => polar(a + 30, 70));
      return line('M' + p.map(q => q.map(n => n.toFixed(1)).join(' ')).join('L') + 'Z', gold, 4) +
        `<rect x="126" y="72" width="68" height="56" rx="4" fill="${ink}"/><text x="160" y="105" fill="#fff" text-anchor="middle">parcel</text>` +
        p.map(q => dot(...q, 20, '#fff') + rotor(...q)).join('') + word(252, 104, 'neighbours') ;
    },
    fault: () => {
      const arm = a => polar(a, 70), good = [30, 90, 150, 222, 318], old = [210, 330];
      return old.map(a => { const [x, y] = arm(a); return line(`M160 98L${x} ${y}`, grey, 2, 'stroke-dasharray="4 6"'); }).join('') +
        good.map(a => { const [x, y] = arm(a); return line(`M160 98L${x} ${y}`, ink, 6); }).join('') +
        line('M160 98L160 30', grey, 4) + good.map(a => rotor(...arm(a))).join('') + rotor(160, 24, false) +
        dot(160, 98, 20, ink) + word(188, 20, 'failed rotor') + word(246, 58, 'arms sweep') + word(246, 74, 'to rebalance');
    },
    pid: () => line('M30 16V172H300', grey, 2) + line('M30 66H300', gold, 4) +
      line('M34 168C60 168 74 30 104 32S138 92 162 84S196 58 218 63S260 67 298 66', main, 4) + word(298, 56, 'target', 'end') + word(300, 190, 'time', 'end')
  };
  window.drawFigures = root => root.querySelectorAll('[data-fig]').forEach(e => {
    const f = FIG[e.dataset.fig]; if (f) e.innerHTML = `<svg viewBox="0 0 330 196" aria-hidden="true">${f()}</svg>`;
  });
  drawFigures(document);
}
