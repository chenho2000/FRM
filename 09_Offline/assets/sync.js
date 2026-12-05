// The private repository contains one bookmark. Its blob SHA guards concurrent writes.
(() => {
  const progressKey = 'frm.2027.reading.v1';
  const tokenKey = 'frm.private-bookmark.token';
  const api = 'https://api.github.com/repos/chenho2000/frm-reading-progress';
  const endpoint = api + '/contents/bookmark.json';
  const form = document.querySelector('#sync-form');
  const status = document.querySelector('#sync-status');
  let timer, running, again = false;
  let snapshot;
  let lastUpload = 0;
  function get(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function announce(message) {
    if (status) status.textContent = message;
  }
  function controls() {
    if (!form) return;
    form.hidden = Boolean(get(tokenKey));
    document.querySelector('#disconnect').hidden = !form.hidden;
  }
  async function request(url, token, options = {}) {
    const response = await fetch(url, {
      cache: 'no-store', signal: AbortSignal.timeout(12000), ...options,
      headers: {Authorization: 'Bearer ' + token, Accept: 'application/vnd.github+json'}
    });
    if (!response.ok) throw Object.assign(new Error(), {status: response.status});
    return response.json();
  }
  function valid(record) {
    return record && /^(01_Finance_Foundations|02_Core_Readings|03_Review_Handbooks|04_Practice|05_Solutions)\/[\w-]+\.html$/.test(record.path)
      && typeof record.title === 'string' && Number.isInteger(record.index)
      && Number.isFinite(record.fraction) && Number.isFinite(record.y) && Array.isArray(record.open);
  }
  async function upload(token, sha, local) {
    const bytes = new TextEncoder().encode(JSON.stringify(local));
    const content = btoa(Array.from(bytes, b => String.fromCharCode(b)).join(''));
    const result = await request(endpoint, token, {method: 'PUT', keepalive: true,
      body: JSON.stringify({message: 'Save reading position', sha, content})});
    lastUpload = Date.now();
    snapshot = {sha: result.content.sha, updated: local.updated || 0};
  }
  async function exchange(token) {
    const pending = JSON.parse(get(progressKey));
    if (snapshot && valid(pending) && pending.updated > snapshot.updated) {
      try { await upload(token, snapshot.sha, pending); announce('已同步'); return; }
      catch (err) { snapshot = undefined; throw err; }
    }
    const file = await request(endpoint, token);
    if (get(tokenKey) !== token) return;
    const bytes = Uint8Array.from(atob(file.content), c => c.charCodeAt(0));
    const remote = JSON.parse(new TextDecoder().decode(bytes));
    if (remote !== null && !valid(remote)) throw new Error();
    snapshot = {sha: file.sha, updated: remote?.updated || 0};
    const local = JSON.parse(get(progressKey));
    if (remote && (!valid(local) || (remote.updated || 0) > (local.updated || 0))) {
      localStorage.setItem(progressKey, JSON.stringify(remote));
      dispatchEvent(new Event('frm-bookmark'));
    } else if (valid(local) && (!remote || (local.updated || 0) > (remote.updated || 0))) {
      await upload(token, file.sha, local);
    }
    announce('已同步');
  }
  function sync() {
    clearTimeout(timer);
    if (!get(tokenKey)) { announce('仅此设备'); return Promise.resolve(); }
    if (running) { again = true; return running; }
    announce('同步中…');
    running = (async () => {
      do {
        again = false;
        const token = get(tokenKey);
        if (!token) break;
        try {
          try { await exchange(token); }
          catch (err) { if (err.status !== 409) throw err; await exchange(token); }
        } catch (err) {
          announce([401,403,404].includes(err.status) ? '授权失效，请重新连接' : '暂未同步 · 本地已保留');
        }
      } while (again);
    })().finally(() => { running = null; });
    return running;
  }
  function schedule() {
    if (!get(tokenKey)) return;
    // Even continuous scrolling gets checkpoints.
    if (!timer) timer = setTimeout(() => { timer = null; sync(); }, Math.max(1800, lastUpload + 20000 - Date.now()));
  }
  function flush() { clearTimeout(timer); timer = null; return sync(); }
  window.frmSync = {schedule, flush};
  if (form) {
    controls();
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const input = form.elements.token;
      const token = input.value.trim();
      const button = form.querySelector('button');
      button.disabled = true;
      announce('正在验证…');
      try {
        const repo = await request(api, token);
        if (!repo.private) throw new Error();
        await request(endpoint, token);
        localStorage.setItem(tokenKey, token);
        input.value = '';
        controls();
        await flush();
      } catch { announce('连接失败，请检查网络、仓库选择和令牌权限'); }
      finally { button.disabled = false; }
    });
    document.querySelector('#disconnect').addEventListener('click', () => {
      localStorage.removeItem(tokenKey); controls(); announce('仅此设备');
    });
    addEventListener('pageshow', flush);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) flush(); });
  }
  else if (get(tokenKey)) flush();
  addEventListener('online', flush);
})();
