<p align="center">
  <img src="icons/icon128.png" width="88" alt="">
</p>

<h1 align="center">Fusion Manage Global Demo Switcher</h1>

<p align="center">
  <b>English</b> &nbsp;·&nbsp; <a href="README.ja.md">日本語</a> &nbsp;·&nbsp; <a href="README.ko.md">한국어</a>
</p>

<p align="center">
  <a href="https://github.com/yjyoo122/fusion-manage-translator/releases/latest"><img src="https://img.shields.io/github/v/release/yjyoo122/fusion-manage-translator?label=latest%20version&color=0696d7" alt="Latest version"></a>
  <a href="CHANGELOG.md"><img src="https://img.shields.io/badge/changelog-history-555" alt="Changelog"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-555" alt="MIT license"></a>
</p>

A Chrome extension that switches the **Autodesk Fusion Manage** screen language on the fly — **English (original), 日本語, 한국어 and Deutsch** — so you can run the same demo for audiences in different countries.

It only changes the labels you see on screen. It never changes, saves or sends any Fusion Manage data.

<p align="center">
  <img src="docs/images/popup.png" width="300" alt="The extension popup: pick Original, Japanese, Korean or German">
</p>

## Contents

- [What it does](#what-it-does)
- [Before you start](#before-you-start)
- [Install — step by step (first time)](#install)
- [Using it](#using-it)
- [Update to a new version](#update)
- [Uninstall](#uninstall)
- [Troubleshooting](#troubleshooting)
- [Privacy and permissions](#privacy-and-permissions)
- [Version history](#version-history)

## What it does

- **One-click language switch** — Original (English) / 日本語 / 한국어 / Deutsch, from the toolbar icon.
- **Language menu inside Fusion Manage** — an optional dropdown in the Fusion Manage header, so you can switch mid-demo without opening the extension. You can turn it off.
- **More than 1,200 Fusion Manage UI terms per language** — menus, tabs, buttons, field labels, workflow and project-management screens.
- **Your data stays as it is** — record numbers, dates, e-mail addresses and anything users typed are never translated or touched.
- **Remembers your choice** — the language you pick stays on when you open the next page.
- **Debug panel** — shows the active language and how many labels were translated, for troubleshooting.
- Runs **only** on Fusion Manage pages (`https://*.autodeskplm360.net`).

## Before you start

| You need | Notes |
|---|---|
| **Google Chrome** (or Microsoft Edge) on Windows or Mac | Edge works the same way — see [Using Microsoft Edge](#using-microsoft-edge). |
| Access to a **Fusion Manage tenant** | The address looks like `https://yourcompany.autodeskplm360.net`. |
| Permission to use **Developer mode** in Chrome | Some company-managed PCs block it. If the switch is greyed out, see [Troubleshooting](#troubleshooting). |
| About **5 minutes** | |

> [!NOTE]
> This extension is not in the Chrome Web Store. You install it from a folder on your PC ("Load unpacked"). That is why Developer mode is needed, and why updates are done by hand (it takes a minute — see [Update](#update)).

<a id="install"></a>
## Install — step by step (first time)

### Step 1 — Download the latest version

1. Open the **[latest release page](https://github.com/yjyoo122/fusion-manage-translator/releases/latest)**.
2. Under **Assets**, click the file named **`fusion-manage-translator-vX.Y.Z.zip`** (X.Y.Z is the version number).

> [!TIP]
> Download the `fusion-manage-translator-v….zip` file, not "Source code (zip)". The source-code ZIP also works, but it contains extra documentation files and one more folder level.

### Step 2 — Unzip it into a folder you will keep

1. Right-click the downloaded ZIP → **Extract All…**
2. Choose a permanent place, for example **`C:\Tools\FusionManageTranslator`**.
   *(Mac: double-click the ZIP, then move the new folder to e.g. `Documents/FusionManageTranslator`.)*
3. Open that folder and check that you can see **`manifest.json`** directly inside it — not inside another folder.

> [!IMPORTANT]
> Chrome runs the extension straight from this folder. **Do not delete, move or rename it** after installing, and don't leave it in *Downloads* where it might get cleaned up. If the folder disappears, so does the extension.

### Step 3 — Open the Extensions page and turn on Developer mode

1. In Chrome's address bar, type **`chrome://extensions`** and press Enter.
2. Turn on **Developer mode** (top-right corner).

<img src="docs/images/en/step3-developer-mode.png" width="760" alt="chrome://extensions with the Developer mode switch highlighted at the top right">

### Step 4 — Click "Load unpacked" and select the folder

1. Three new buttons appear. Click **Load unpacked**.
2. In the window that opens, select the folder from Step 2 (the one that contains `manifest.json`) and click **Select Folder**.

<img src="docs/images/en/step4-load-unpacked.png" width="760" alt="The Load unpacked button highlighted under the page title">

### Step 5 — Check that it is installed

A card called **Fusion Manage Global Demo Switcher** appears with its version number. Make sure the switch at the bottom-right of the card is **on** (blue).

<img src="docs/images/en/step5-installed.png" width="760" alt="The Fusion Manage Global Demo Switcher card on the Extensions page">

> [!NOTE]
> The ID shown on the card will be different on your PC. That is normal.

### Step 6 — Pin the icon to the toolbar

1. Click the **Extensions** icon (the puzzle piece 🧩) to the right of the address bar.
2. Click the **pin** 📌 next to **Fusion Manage Global Demo Switcher**.

The globe icon now stays on your toolbar.

### Step 7 — Try it

1. Open your Fusion Manage tenant. **If it was already open, reload the page (F5)** — the extension only starts on pages loaded after it was installed.
2. Click the extension icon and choose a language. The screen switches immediately.
3. Choose **Original** to go back to English.

That's it — you're set up. 🎉

### Using Microsoft Edge

The steps are the same, with two differences:

- Open **`edge://extensions`** instead of `chrome://extensions`.
- In Edge, the **Developer mode** switch is in the left-hand menu (if you don't see the menu, make the window wider). Then click **Load unpacked**.

## Using it

| What you want | How |
|---|---|
| Change the language | Click the toolbar icon → choose **Original / 日本語 / 한국어 / Deutsch**. Or use the language menu in the Fusion Manage header. |
| Go back to English | Choose **Original**. |
| Hide the language menu inside Fusion Manage | Toolbar icon → turn off **Show header dropdown**. |
| See whether it is working | Toolbar icon → the status line says **Active on Fusion Manage page**, and **Debug info** shows how many labels were translated. |

<a id="update"></a>
## Update to a new version

Extensions installed with "Load unpacked" don't update themselves. When a new version is released:

1. Download the new **`fusion-manage-translator-vX.Y.Z.zip`** from the [latest release page](https://github.com/yjyoo122/fusion-manage-translator/releases/latest).
2. Extract it **into the same folder you used in Step 2**, and choose **Replace the files** when asked.
3. Go to **`chrome://extensions`** and click the **reload** button ↻ on the extension's card. The version number on the card changes to the new one.
4. Reload any open Fusion Manage tabs (F5).

<img src="docs/images/en/update-reload.png" width="420" alt="The extension card with the version number and the reload button highlighted">

**Which version do I have?** Compare the number on the card with the *latest version* badge at the top of this page. What changed in each version is listed in the [changelog](CHANGELOG.md).

> [!TIP]
> If you cloned this repository with Git, run `git pull` in the folder instead of steps 1–2, then reload.

<a id="uninstall"></a>
## Uninstall

1. Go to `chrome://extensions`, find **Fusion Manage Global Demo Switcher** and click **Remove**.
2. Delete the folder from Step 2.

## Troubleshooting

| Problem | What to do |
|---|---|
| **"Manifest file is missing or unreadable"** when loading | You selected the wrong folder level. Select the folder that has `manifest.json` directly inside it — often one level deeper than you think. |
| **Developer mode is greyed out** or says it is managed by your organization | Your company's IT policy blocks unpacked extensions. Ask your IT team to allow it; there is no workaround on your side. |
| **Nothing is translated** | ① Check the address is `https://….autodeskplm360.net`. ② Reload the page (F5). ③ Make sure the extension's switch is on in `chrome://extensions`. ④ Click the icon and pick a language other than *Original*. |
| **Some words stay in English** | Only built-in Fusion Manage terms are translated. Your own data — item names, descriptions, custom field values — is deliberately left alone. Custom field names that are unique to your tenant may not be in the glossary yet. |
| **The extension disappeared or shows an error** after moving files | The folder from Step 2 was moved or deleted. Put it back, or click **Remove** and repeat Step 4 with the new location. |
| **The language menu covers something in the header** | Turn off **Show header dropdown** in the popup and use the toolbar icon instead. |

Still stuck? [Open an issue](https://github.com/yjyoo122/fusion-manage-translator/issues) with a screenshot and your version number.

## Privacy and permissions

- No analytics, no tracking, and no calls to any translation service — all translations are built into the extension.
- It reads the text on Fusion Manage pages only to swap the labels on your screen. It never changes, saves or sends your data.

| Permission | Why it is needed |
|---|---|
| `storage` | Remember the language you chose and whether the header menu is on. |
| `activeTab`, `scripting` | Let the toolbar popup talk to the Fusion Manage tab you have open. |
| Access to `https://*.autodeskplm360.net/*` | The only sites the extension runs on. |

## Version history

- **[CHANGELOG.md](CHANGELOG.md)** — what changed in every version.
- **[Releases](https://github.com/yjyoo122/fusion-manage-translator/releases)** — download any version, old or new.

## License

[MIT](LICENSE)
