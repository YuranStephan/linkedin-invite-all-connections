// Invite All Connections for LinkedIn Pages
// Ticks the checkboxes in LinkedIn's "Invite connections to follow your Page" dialog.
// It never clicks "Invite": sending the invitations is always up to you.

(() => {
  if (window.__inviteAllConnections) return;
  window.__inviteAllConnections = true;

  const api = globalThis.browser ?? globalThis.chrome;

  // status: ready | noList | selecting | loading | stopped | done | ended
  const state = { running: false, selected: 0, limit: 0, status: 'ready' };
  let stopRequested = false;

  const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

  const findCheckboxes = () => [...document.querySelectorAll(
    'input[type="checkbox"][name="invitee-suggestion-card"], ' +
    'input[type="checkbox"][id^="invitee-picker"]'
  )];

  // LinkedIn in English or Portuguese.
  const findShowMoreButton = () => [...document.querySelectorAll('button')]
    .find(b => b.offsetParent !== null &&
      /show more results|exibir mais resultados/i.test(b.innerText || ''));

  async function selectConnections(limit) {
    state.running = true;
    state.selected = 0;
    state.limit = limit;
    stopRequested = false;

    if (!findCheckboxes().length) {
      state.running = false;
      state.status = 'noList';
      return;
    }

    state.status = 'selecting';
    let emptyRounds = 0;

    while (!stopRequested && state.selected < limit && emptyRounds < 4) {
      const unchecked = findCheckboxes().filter(c => !c.checked && !c.disabled);

      for (const box of unchecked) {
        if (stopRequested || state.selected >= limit) break;
        box.click();
        if (!box.checked) document.querySelector(`label[for="${CSS.escape(box.id)}"]`)?.click();
        if (box.checked) state.selected++;
        await sleep(300 + Math.random() * 400);
      }
      if (stopRequested || state.selected >= limit) break;

      const showMore = findShowMoreButton();
      if (showMore) {
        state.status = 'loading';
        showMore.scrollIntoView({ block: 'center' });
        await sleep(500);
        showMore.click();
        await sleep(2500 + Math.random() * 1000);
        state.status = 'selecting';
        emptyRounds = 0;
      } else {
        const all = findCheckboxes();
        all[all.length - 1]?.scrollIntoView({ block: 'end' });
        await sleep(2000);
        emptyRounds++;
      }
    }

    state.running = false;
    state.status = stopRequested ? 'stopped' : state.selected >= limit ? 'done' : 'ended';
  }

  api.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
    if (msg.cmd === 'start' && !state.running) {
      const limit = Math.max(1, Math.min(1000, parseInt(msg.limit, 10) || 100));
      selectConnections(limit);
    } else if (msg.cmd === 'stop') {
      stopRequested = true;
    }
    sendResponse({ ...state, listOpen: findCheckboxes().length > 0 });
  });
})();
