(() => {
  const key = 'frm.2027.reading.v1';
  const studyPath = /^(?:01_Finance_Foundations|02_Core_Readings|03_Review_Handbooks|04_Practice|05_Solutions)\/[\w-]+\.html$/;
  function read() {
    try {
      const record = JSON.parse(localStorage.getItem(key));
      if (record && studyPath.test(record.path) && typeof record.title === 'string') return record;
    } catch { /* Storage can be unavailable in private browsing. */ }
  }

  const start = document.querySelector('#study-home .start');
  if (start) {
    const label = start.firstChild;
    const note = document.querySelector('#last-reading');
    function refresh() {
      const record = read();
      start.href = record ? record.path + '?resume' : '01_Finance_Foundations/01.html';
      label.textContent = record ? '继续学习 ' : '读第一课 ';
      note.textContent = record?.title || '从第一课开始';
      document.querySelector('#bookmark-section').textContent = record ? record.section || '篇首' : '谁欠谁的钱：现金流与资产负债表';
      const meter = document.querySelector('.meter');
      meter.hidden = !Number.isFinite(record?.percent);
      if (!meter.hidden) {
        meter.querySelector('progress').value = record.percent;
        meter.querySelector('span').textContent = record.percent + '%';
      }
    }
    refresh();
    start.addEventListener('click', async event => {
      if (!window.frmSync || event.metaKey || event.ctrlKey || event.shiftKey) return;
      event.preventDefault();
      await window.frmSync.flush();
      refresh();
      location.assign(start.href);
    });
    addEventListener('frm-bookmark', refresh);
    addEventListener('pageshow', refresh);
    addEventListener('storage', refresh);
    return;
  }

  const path = location.pathname.split('/').slice(-2).join('/');
  if (!studyPath.test(path) || path.endsWith('/Index.html')) return;
  const article = document.querySelector('#lesson');
  const blocks = Array.from(article.children);
  const details = Array.from(article.querySelectorAll('details'));
  const title = article.querySelector('h1').textContent.trim();
  const sectionLinks = Array.from(document.querySelectorAll('.toc a[href^="#"]'));
  let activeLink;
  let timer;
  let ready = false;
  let lastPosition;
  const line = document.createElement('progress');
  line.className = 'reader-progress';
  line.max = 100;
  line.setAttribute('aria-label', '篇内阅读位置');
  document.body.append(line);

  function save() {
    clearTimeout(timer);
    timer = undefined;
    if (!ready) return;
    // The page is ordered vertically. Locate the block at the reading edge.
    const edge = 8;
    let low = 0, high = blocks.length;
    while (low < high) {
      const mid = Math.floor((low + high) / 2);
      const rect = blocks[mid].getBoundingClientRect();
      if (!blocks[mid].getClientRects().length || rect.bottom <= edge) low = mid + 1;
      else high = mid;
    }
    const index = Math.min(low, blocks.length - 1);
    const rect = blocks[index].getBoundingClientRect();
    let heading = blocks[index];
    while (heading && !heading.matches('h2,h3')) heading = heading.previousElementSibling;
    const link = heading && sectionLinks.find(a => decodeURIComponent(a.hash.slice(1)) === heading.id);
    if (activeLink !== link) {
      activeLink?.removeAttribute('aria-current');
      link?.setAttribute('aria-current', 'location');
      activeLink = link;
    }
    const record = {
      path, title, section: heading?.textContent.trim() || '',
      index, fraction: (edge - rect.top) / Math.max(1, rect.height),
      y: scrollY, open: details.flatMap((element, i) => element.open ? [i] : [])
    };
    record.percent = Math.round(100 * Math.min(1, Math.max(0, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))));
    line.value = record.percent;
    const position = JSON.stringify(record);
    if (position === lastPosition) return;
    lastPosition = position;
    record.updated = Date.now();
    try { localStorage.setItem(key, JSON.stringify(record)); window.frmSync?.schedule(); } catch { /* Reading still works. */ }
  }

  async function begin() {
    if (new URLSearchParams(location.search).has('resume')) {
      const record = read();
      if (record?.path === path) {
        for (const i of record.open || []) if (details[i]) details[i].open = true;
        await document.fonts.ready;
        const block = blocks[record.index];
        const rect = block?.getBoundingClientRect();
        const target = rect?.height && record.y > 0
          ? scrollY + rect.top + record.fraction * rect.height - 8 : record.y;
        scrollTo(0, target);
      }
      const url = new URL(location.href);
      url.searchParams.delete('resume');
      history.replaceState(history.state, '', url);
    }
    ready = true;
    if (!document.hidden) save();
  }
  addEventListener('load', begin, {once: true});
  addEventListener('scroll', () => {
    if (!document.hidden && !timer) timer = setTimeout(() => { timer = undefined; save(); }, 180);
  }, {passive: true});
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { save(); window.frmSync?.flush(); }
  });
  addEventListener('pagehide', () => {
    if (!document.hidden) save();
  });
})();
