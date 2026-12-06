# Invite All Connections for LinkedIn Pages

**A browser extension for Chrome, Edge and Firefox that selects your connections for you in the "Invite connections" dialog of your LinkedIn Company Page, loading more people as it goes.** You choose how many, watch the progress, and then review the list and click **Invite** yourself.

Inviting connections to follow a LinkedIn Page means ticking hundreds of boxes one by one. This extension ticks them for you, so growing a Page's followers takes a minute instead of an hour.

*Português abaixo ↓*

## Features

- Selects up to **1,000 connections** in one run (default 200).
- Clicks **"Show more results"** automatically to load more people.
- **Never sends anything:** it only ticks the boxes. The final click on **Invite** is always yours.
- Progress bar, live counter and a **Stop** button.
- Short random pauses between clicks, so the page keeps up.
- Remembers the last number you used.
- Interface in **English** and **Portuguese**, following your browser's language. Works with LinkedIn in English and Portuguese.
- One codebase, Manifest V3, for **Chrome, Edge, Brave, Opera and Firefox**.

## Install

Download this repository (**Code → Download ZIP**) and unzip it, or `git clone` it. The extension is in the [`extension`](extension) folder.

**Chrome, Edge, Brave, Opera**

1. Open `chrome://extensions` (or `edge://extensions`).
2. Turn on **Developer mode**.
3. Click **Load unpacked** and select the `extension` folder.

**Firefox** (version 142 or newer)

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…** and select `extension/manifest.json`.

A temporary add-on is removed when Firefox closes. For a permanent install, sign it through [addons.mozilla.org](https://addons.mozilla.org/developers/); `npx web-ext build --source-dir extension` builds the package.

## How to use

1. On LinkedIn, open your Page as an admin and open the **Invite connections** dialog.
2. Click the extension icon.
3. Enter how many people to select and click **Start**.
4. When it finishes, check the list and click **Invite** on LinkedIn.

LinkedIn limits how many invitations a Page can send each month. Set the number to the credits you have left.

## Project structure

| File | Role |
| --- | --- |
| [`extension/content.js`](extension/content.js) | Runs on linkedin.com, finds the checkboxes, ticks them and loads more |
| [`extension/popup.html`](extension/popup.html), [`popup.js`](extension/popup.js) | The window you open from the toolbar: number, Start/Stop, progress |
| [`extension/_locales`](extension/_locales) | Interface text in English and Portuguese |

Plain JavaScript, no dependencies and no build step.

## Privacy

Full policy: [PRIVACY.md](PRIVACY.md).

The extension collects nothing and makes no network requests. It runs only on `linkedin.com`, and only reads and ticks the checkboxes in the invite dialog. Permissions: `activeTab` and access to `www.linkedin.com`.

## Disclaimer

Use it responsibly and within [LinkedIn's User Agreement](https://www.linkedin.com/legal/user-agreement). Not affiliated with or endorsed by LinkedIn.

## Author

Made by **Yuran Stefan Magodine** in Mozambique.

- GitHub: [@YuranStephan](https://github.com/YuranStephan)
- LinkedIn: [Yuran Stefan Magodine](https://www.linkedin.com/in/yuranstefan)

If this extension saves you time, a ⭐ on the repository helps other people find it.

## License

[MIT](LICENSE) © 2026 Yuran Stefan Magodine

---

## Português

**Extensão para Chrome, Edge e Firefox que marca automaticamente as suas conexões na janela "Convidar" da sua página do LinkedIn**, carregando mais pessoas à medida que avança. Você escolhe quantas, acompanha o progresso e no fim confere a lista e clica em **Convidar**.

**O que faz**

- Marca até 1.000 conexões de uma vez (200 por omissão).
- Clica em "Exibir mais resultados" sozinha para carregar mais pessoas.
- Não envia nada: só marca as caixas. O clique em **Convidar** é sempre seu.
- Barra de progresso, contador e botão **Parar**.
- Interface em português ou inglês, conforme a língua do browser.

**Instalar no Chrome ou Edge:** abra `chrome://extensions`, ligue o **Modo de programador**, clique em **Carregar sem compactação** e escolha a pasta `extension`.

**Instalar no Firefox:** abra `about:debugging#/runtime/this-firefox`, clique em **Carregar extensão temporária…** e escolha `extension/manifest.json`.

**Usar:** abra a janela **Convidar** da sua página (aba Conexões), clique no ícone da extensão, escolha o número e clique em **Iniciar**.

O LinkedIn limita os convites que uma página pode enviar por mês: use um número que caiba nos créditos que tem.
