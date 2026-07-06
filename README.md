# Fusion Manage Global Demo Switcher

A Chrome extension that translates the **Autodesk Fusion Manage** user interface on the fly for bright, demo-safe multilingual presentations.

Switch the on-screen UI language between **English (Original), 日本語, 한국어, and Deutsch** with one click. Only UI labels are translated — **no record data is ever read from or written back to your tenant.**

## Features

- One-click language switch: Original / Japanese / Korean / German
- Optional in-app header dropdown, so you can switch without opening the popup
- Debug panel showing active language and translation counts
- Runs only on `*.autodeskplm360.net` pages
- Purely client-side and read-only — translates visible UI text, never modifies data

## Install (Load Unpacked)

This extension is distributed as an unpacked extension (not via the Chrome Web Store).

1. Download this repository:
   - Click **Code ▸ Download ZIP** and unzip it, **or**
   - Clone it: `git clone https://github.com/<your-username>/fusion-manage-translator.git`
2. Open Chrome and go to `chrome://extensions`.
3. Enable **Developer mode** (top-right toggle).
4. Click **Load unpacked** and select the extension folder (the one containing `manifest.json`).
5. Pin the extension, open Fusion Manage, and click the icon to pick a language.

## Updating

Because this is a Load Unpacked extension, it does **not** auto-update from this repo.
To get the latest version:

1. `git pull` (or re-download the ZIP) into the same folder.
2. Go to `chrome://extensions` and click the **refresh/reload** icon on the extension card.

## Privacy

- No analytics, no network calls to third parties.
- Reads visible UI text to swap labels; does not read, store, or transmit record data.
- Requires `storage` (remember your language choice), `activeTab`, and `scripting` permissions, scoped to `*.autodeskplm360.net` only.

## License

[MIT](LICENSE)
