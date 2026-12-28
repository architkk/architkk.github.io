/* Fills the pages from the files in content/. You should not need to change this file for a normal update. */
{
  const $ = id => document.getElementById(id);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
  const months = 'January February March April May June July August September October November December'.split(' ');
  const when = d => { const [y, m, n] = d.split('-'); return [m && months[m - 1].slice(0, 3), y].filter(Boolean).join(' '); };
  const missing = what => `<li>This list could not be loaded. Please check content/${what}.js.</li>`;

  /* News */
  const newsRows = list => list.map(n => `<li><span class="when">${esc(when(n.date))}</span><span>${esc(n.text)}${n.link ? ` <a href="${esc(n.link)}">Read more</a>` : ''}</span></li>`).join('');
  for (const box of document.querySelectorAll('[data-news]')) {
    const all = window.NEWS && [...NEWS].sort((a, b) => b.date.localeCompare(a.date));
    box.innerHTML = all ? newsRows(all.slice(0, +box.dataset.news || all.length)) : missing('news');
  }

  /* Publications */
  const TOPICS = { learning: 'Physics-Informed Learning', vision: 'Vision-Based Control', robust: 'Robust and Nonlinear Control', agents: 'Multi-Agent Control', fault: 'Fault Tolerance' };
  const papers = window.PUBLICATIONS, times = n => `${n} citation${n === 1 ? '' : 's'}`;
  const paper = p => `<li class="paper"><p class="title">${p.doi ? `<a href="https://doi.org/${esc(p.doi)}">${esc(p.title)}</a>` : esc(p.title)}</p>` +
    `<p class="by">${esc(p.authors).replace(/Archit Krishna Kamath\*?/, '<b>$&</b>')}</p><p class="by">${esc(p.venue)}</p>` +
    `<p class="tags">${p.topics.map(t => `<a href="publications.html#${esc(t)}" data-topic="${esc(t)}">${esc(TOPICS[t] || t)}</a>`).join('')}${$('papers') ? (p.keywords || []).map(k => `<button type="button" data-key="${esc(k)}">${esc(k)}</button>`).join('') : ''}${p.cited ? `<span>${times(p.cited)}</span>` : ''}</p></li>`;
  for (const e of document.querySelectorAll('[data-count]'))
    if (papers) e.textContent = papers.filter(p => p.topics.includes(e.dataset.count)).length;
  for (const e of document.querySelectorAll('[data-total]'))
    if (papers) e.textContent = papers.filter(p => p.type === e.dataset.total).length;
  if ($('recent')) $('recent').innerHTML = papers ? papers.filter(p => p.type === 'journal').slice(0, 3).map(paper).join('') : missing('publications');

  if ($('papers')) {
    let topic = '';
    const tiles = [...document.querySelectorAll('.tiles button')];
    const show = () => {
      tiles.forEach(b => b.setAttribute('aria-pressed', b.dataset.topic === topic));
      if (!papers) return void ($('papers').innerHTML = `<ul>${missing('publications')}</ul>`);
      const words = $('find').value.toLowerCase().split(/\s+/).filter(Boolean), type = $('type').value, key = $('key').value;
      const hits = papers.filter(p => (!type || p.type === type) && (!topic || p.topics.includes(topic)) && (!key || (p.keywords || []).includes(key)) &&
        words.every(w => `${p.title} ${p.authors} ${p.venue} ${p.year} ${(p.keywords || []).join(' ')}`.toLowerCase().includes(w)));
      $('shown').textContent = hits.length ? `Showing ${hits.length} of ${papers.length}${topic ? ` in ${TOPICS[topic]}` : ''}` : 'Nothing matches. Try fewer words or another topic.';
      $('clear').hidden = !(topic || type || key || words.length);
      $('papers').innerHTML = $('sort').value === 'cited'
        ? `<ul class="rows">${[...hits].sort((a, b) => b.cited - a.cited || b.year - a.year).map(paper).join('')}</ul>`
        : [...new Set(hits.map(p => p.year))].sort((a, b) => b - a)
          .map(y => `<h2 class="year">${y}</h2><ul class="rows">${hits.filter(p => p.year === y).map(paper).join('')}</ul>`).join('');
    };
    const pick = t => { topic = TOPICS[t] ? t : ''; show(); };
    if (papers) $('key').insertAdjacentHTML('beforeend', [...new Set(papers.flatMap(p => p.keywords || []))].sort().map(k => `<option>${esc(k)}</option>`).join(''));
    for (const id of ['find', 'type', 'sort', 'key']) $(id).addEventListener('input', show);
    tiles.forEach(b => b.addEventListener('click', () => pick(topic === b.dataset.topic ? '' : b.dataset.topic)));
    $('papers').addEventListener('click', e => { const k = e.target.closest('[data-key]'); if (k) { $('key').value = k.dataset.key; show(); $('list').scrollIntoView(); return; } const a = e.target.closest('[data-topic]'); if (a) { e.preventDefault(); pick(a.dataset.topic); $('list').scrollIntoView(); } });
    $('clear').addEventListener('click', () => { $('find').value = $('type').value = $('key').value = ''; pick(''); });
    /* Links such as publications.html#vision filter the list and open the page at it */
    const open = () => { pick(location.hash.slice(1)); if (topic) $('list').scrollIntoView(); };
    addEventListener('hashchange', open);
    open();
    /* Once more when fonts are in, unless this is a reload or the Back button */
    addEventListener('load', () => { if (topic && performance.getEntriesByType('navigation')[0]?.type === 'navigate') $('list').scrollIntoView(); });
  }

  /* Citation growth */
  if ($('growth')) {
    const c = window.CITATIONS;
    if (c) {
      const list = Object.entries(c.years), top = Math.max(...list.map(y => y[1]));
      $('growth').innerHTML = list.map(([y, n]) => `<li><b>${+n}</b><i style="height:${n / top * 100}%"></i><span>${esc(y)}</span></li>`).join('');
      $('total').textContent = c.total; $('hindex').textContent = c.hIndex; $('asof').textContent = c.date;
    } else $('growth').innerHTML = missing('citations');
  }

  /* Pictures that enlarge when selected */
  const pics = document.querySelectorAll('button.pic');
  if (pics.length) {
    const box = document.createElement('dialog'); box.className = 'big'; document.body.append(box);
    box.addEventListener('click', () => box.close());
    pics.forEach(b => b.addEventListener('click', () => {
      const img = b.querySelector('img').cloneNode(), close = document.createElement('button');
      close.type = 'button'; close.className = 'button'; close.textContent = 'Close';
      const note = document.createElement('p'); note.textContent = b.dataset.note || '';
      box.replaceChildren(img, ...(b.dataset.note ? [note] : []), close); box.showModal();
    }));
  }
}
