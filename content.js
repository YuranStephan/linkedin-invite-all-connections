// Fluxora Growth – Convites
// Marca as caixas de seleção na janela "Convidar para seguir a página" do LinkedIn.
// Não clica em "Convidar": o envio fica sempre com você.

(() => {
  if (window.__fluxoraGrowth) return;
  window.__fluxoraGrowth = true;

  const estado = { rodando: false, marcados: 0, limite: 0, mensagem: 'Pronto para começar.' };
  let parar = false;

  const pausa = ms => new Promise(r => setTimeout(r, ms));

  const acharCaixas = () => [...document.querySelectorAll(
    'input[type="checkbox"][name="invitee-suggestion-card"], ' +
    'input[type="checkbox"][id^="invitee-picker"]'
  )];

  const acharBotaoMais = () => [...document.querySelectorAll('button')]
    .find(b => b.offsetParent !== null &&
      /exibir mais resultados|show more results/i.test(b.innerText || ''));

  const contarSelecionados = () => acharCaixas().filter(c => c.checked).length;

  async function selecionar(limite) {
    estado.rodando = true;
    estado.marcados = 0;
    estado.limite = limite;
    parar = false;

    if (!acharCaixas().length) {
      estado.rodando = false;
      estado.mensagem = 'Não encontrei a lista. Abra a janela "Convidar" na aba Conexões.';
      return;
    }

    estado.mensagem = 'Marcando…';
    let rodadasVazias = 0;

    while (!parar && estado.marcados < limite && rodadasVazias < 4) {
      const livres = acharCaixas().filter(c => !c.checked && !c.disabled);

      for (const c of livres) {
        if (parar || estado.marcados >= limite) break;
        c.click();
        if (!c.checked) document.querySelector(`label[for="${CSS.escape(c.id)}"]`)?.click();
        if (c.checked) estado.marcados++;
        await pausa(300 + Math.random() * 400);
      }
      if (parar || estado.marcados >= limite) break;

      const botao = acharBotaoMais();
      if (botao) {
        estado.mensagem = 'Carregando mais pessoas…';
        botao.scrollIntoView({ block: 'center' });
        await pausa(500);
        botao.click();
        await pausa(2500 + Math.random() * 1000);
        estado.mensagem = 'Marcando…';
        rodadasVazias = 0;
      } else {
        const todas = acharCaixas();
        todas[todas.length - 1]?.scrollIntoView({ block: 'end' });
        await pausa(2000);
        rodadasVazias++;
      }
    }

    estado.rodando = false;
    if (parar) {
      estado.mensagem = `Parado. ${estado.marcados} marcadas nesta rodada.`;
    } else if (estado.marcados >= limite) {
      estado.mensagem = `Pronto: ${estado.marcados} marcadas. Confira e clique em "Convidar".`;
    } else {
      estado.mensagem = `A lista acabou: ${estado.marcados} marcadas. Confira e clique em "Convidar".`;
    }
  }

  browser.runtime.onMessage.addListener(msg => {
    if (msg.cmd === 'start' && !estado.rodando) {
      const limite = Math.max(1, Math.min(1000, parseInt(msg.limite, 10) || 100));
      selecionar(limite);
    } else if (msg.cmd === 'stop') {
      parar = true;
    }
    return Promise.resolve({
      ...estado,
      listaAberta: acharCaixas().length > 0,
      selecionadosNaTela: contarSelecionados()
    });
  });
})();
