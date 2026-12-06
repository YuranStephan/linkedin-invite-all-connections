const api = globalThis.browser ?? globalThis.chrome;
const t = (key, ...subs) => api.i18n.getMessage(key, subs.map(String));
const $ = id => document.getElementById(id);
let tabId = null;

document.documentElement.lang = api.i18n.getUILanguage();
for (const el of document.querySelectorAll('[data-i18n]')) el.textContent = t(el.dataset.i18n);
$('message').textContent = t('statusChecking');

async function send(cmd, extra = {}) {
  if (tabId === null) return null;
  try {
    return await api.tabs.sendMessage(tabId, { cmd, ...extra });
  } catch {
    return null; // no content script on this tab (yet)
  }
}

function statusText(st) {
  switch (st.status) {
    case 'selecting': return t('statusSelecting');
    case 'loading': return t('statusLoadingMore');
    case 'stopped': return t('statusStopped', st.selected);
    case 'done': return t('statusDone', st.selected);
    case 'ended': return t('statusListEnded', st.selected);
    case 'noList': return t('statusNoList');
    default: return t('statusReady');
  }
}

function render(st) {
  if (!st) {
    $('start').disabled = true;
    $('message').textContent = t('statusOpenLinkedIn');
    return;
  }
  $('start').hidden = st.running;
  $('stop').hidden = !st.running;
  $('limit').disabled = st.running;
  $('start').disabled = !st.running && !st.listOpen;

  const total = st.limit || parseInt($('limit').value, 10) || 0;
  $('counter').textContent = `${st.selected} / ${total}`;
  $('progress').style.width = total ? `${Math.min(100, (st.selected / total) * 100)}%` : '0';

  $('message').textContent = !st.running && !st.listOpen ? t('statusNoList') : statusText(st);
}

async function refresh() {
  render(await send('status'));
}

$('start').addEventListener('click', async () => {
  try { localStorage.setItem('limit', $('limit').value); } catch {}
  render(await send('start', { limit: $('limit').value }));
});

$('stop').addEventListener('click', async () => {
  render(await send('stop'));
});

(async () => {
  try {
    const saved = localStorage.getItem('limit');
    if (saved) $('limit').value = saved;
  } catch {}
  const [tab] = await api.tabs.query({ active: true, currentWindow: true });
  if (tab && /^https:\/\/www\.linkedin\.com\//.test(tab.url || '')) tabId = tab.id;
  await refresh();
  setInterval(refresh, 600);
})();
