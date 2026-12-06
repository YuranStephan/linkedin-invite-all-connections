# Fluxora Growth: invite all LinkedIn connections to follow your Page

**A Firefox extension that selects your connections for you in LinkedIn's "Invite connections to follow" dialog, loading more people as it goes.** You choose how many, watch the progress, and then review the list and click **Invite** yourself.

Inviting connections to follow a LinkedIn Company Page means ticking hundreds of boxes one by one. This extension ticks them for you, so growing a Page's followers takes a minute instead of an hour.

*Português abaixo ↓*

## Features

- Selects up to **1,000 connections** in one run (default 200).
- Clicks **"Show more results"** automatically to load more people.
- **Never sends anything:** it only ticks the boxes. The final click on **Invite** is always yours.
- Progress bar, live counter and a **Stop** button.
- Short random pauses between clicks, so the page keeps up.
- Remembers the last number you used.
- Works with LinkedIn in **English** and **Portuguese**. The extension's interface is in Portuguese.

## Install (Firefox)

1. Download this repository (**Code → Download ZIP**) and unzip it, or `git clone` it.
2. Open `about:debugging#/runtime/this-firefox`.
3. Click **Load Temporary Add-on…** and select [`manifest.json`](manifest.json).

A temporary add-on is removed when Firefox closes. For a permanent install, sign it through [addons.mozilla.org](https://addons.mozilla.org/developers/) (`npx web-ext build` builds the package).

Requires Firefox 142 or newer.

## How to use

1. On LinkedIn, open your Page as an admin and go to the **Invite connections** dialog.
2. Click the extension icon.
3. Enter how many people to select and click **Iniciar** (Start).
4. When it finishes, check the list and click **Invite** on LinkedIn.

LinkedIn limits how many invitations a Page can send each month. Set the number to the credits you have left.

## Privacy

The extension collects nothing and makes no network requests. It runs only on `linkedin.com`, and only reads and ticks the checkboxes in the invite dialog. Permission: `activeTab`.

## Disclaimer

Use it responsibly and within [LinkedIn's User Agreement](https://www.linkedin.com/legal/user-agreement). Not affiliated with or endorsed by LinkedIn.

## License

[MIT](LICENSE) © 2026 Yuran Stefan Magodine

---

## Português

**Extensão para Firefox que marca automaticamente as suas conexões na janela "Convidar para seguir a página" do LinkedIn**, carregando mais pessoas à medida que avança. Você escolhe quantas, acompanha o progresso e no fim confere a lista e clica em **Convidar**.

**O que faz**

- Marca até 1.000 conexões de uma vez (200 por omissão).
- Clica em "Exibir mais resultados" sozinha para carregar mais pessoas.
- Não envia nada: só marca as caixas. O clique em **Convidar** é sempre seu.
- Barra de progresso, contador e botão **Parar**.
- Pausas curtas e aleatórias entre cliques.

**Instalar:** abra `about:debugging#/runtime/this-firefox`, clique em **Carregar extensão temporária…** e escolha o `manifest.json`.

**Usar:** abra a janela **Convidar** da sua página (aba Conexões), clique no ícone da extensão, escolha o número e clique em **Iniciar**.

O LinkedIn limita os convites que uma página pode enviar por mês: use um número que caiba nos créditos que tem.
