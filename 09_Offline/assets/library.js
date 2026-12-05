(() => {
  const search = document.querySelector('.course-search input');
  const filters = document.querySelector('.shelves');
  const buttons = Array.from(filters.querySelectorAll('button'));
  const rows = Array.from(document.querySelectorAll('.course-list li'));
  const more = document.querySelector('.more-courses');
  const count = document.querySelector('.catalog-count');
  let group = '';
  let limit = 6;
  function render() {
    const query = search.value.trim().toLowerCase();
    let matches = 0;
    for (const row of rows) {
      const text = (row.textContent + ' ' + row.dataset.english).toLowerCase();
      const match = (!group || row.dataset.group === group) && (!query || text.includes(query));
      row.hidden = !match || ++matches > limit;
    }
    more.hidden = matches <= limit;
    count.textContent = matches ? (group || '全部课程') + ' · ' + matches + ' 篇' : '未找到课程，试试其他关键词或科目。';
  }
  for (const button of buttons) button.addEventListener('click', () => {
    group = button.dataset.group;
    for (const item of buttons) item.setAttribute('aria-pressed', String(item === button));
    limit = 6;
    render();
  });
  search.addEventListener('input', () => { limit = 6; render(); });
  more.addEventListener('click', () => {
    const previous = rows.filter(row => !row.hidden).length;
    limit += 12;
    render();
    rows.filter(row => !row.hidden)[previous]?.querySelector('a').focus();
  });
  filters.hidden = false;
  search.parentElement.hidden = false;
  render();
  function revealGuide() {
    if (!location.hash) return;
    let id;
    try { id = decodeURIComponent(location.hash.slice(1)); } catch { return; }
    const target = document.getElementById(id);
    const guide = target?.closest('.guide');
    if (guide && !guide.open) { guide.open = true; target.scrollIntoView(); }
  }
  revealGuide();
  addEventListener('hashchange', revealGuide);
})();
