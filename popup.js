const $ = id => document.getElementById(id);
let abaId = null;

async function enviar(cmd, extra = {}) {
  if (abaId === null) return null;
  try {
    return await browser.tabs.sendMessage(abaId, { cmd, ...extra });
  } catch {
    return null;
  }
}

function mostrar(st) {
  if (!st) {
    $('iniciar').disabled = true;
    $('mensagem').textContent =
      'Abra o LinkedIn nesta aba. Se ele já estava aberto antes de instalar a extensão, recarregue a página (F5).';
    return;
  }
  $('iniciar').hidden = st.rodando;
  $('parar').hidden = !st.rodando;
  $('limite').disabled = st.rodando;
  $('iniciar').disabled = !st.rodando && !st.listaAberta;

  const total = st.limite || parseInt($('limite').value, 10) || 0;
  $('contador').textContent = `${st.marcados} / ${total}`;
  $('progresso').style.width = total ? `${Math.min(100, (st.marcados / total) * 100)}%` : '0';

  $('mensagem').textContent = !st.rodando && !st.listaAberta
    ? 'Não encontrei a lista. Abra a janela "Convidar" na aba Conexões.'
    : st.mensagem;
}

async function atualizar() {
  mostrar(await enviar('status'));
}

$('iniciar').addEventListener('click', async () => {
  try { localStorage.setItem('limite', $('limite').value); } catch {}
  mostrar(await enviar('start', { limite: $('limite').value }));
});

$('parar').addEventListener('click', async () => {
  mostrar(await enviar('stop'));
});

(async () => {
  try {
    const salvo = localStorage.getItem('limite');
    if (salvo) $('limite').value = salvo;
  } catch {}
  const [aba] = await browser.tabs.query({ active: true, currentWindow: true });
  if (aba && /^https:\/\/www\.linkedin\.com\//.test(aba.url || '')) abaId = aba.id;
  await atualizar();
  setInterval(atualizar, 600);
})();
