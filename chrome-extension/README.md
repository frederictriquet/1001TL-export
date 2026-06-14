# 1001Tracklists Copier — Chrome (Manifest V3)

Chrome version of the extension: copies the track list (`artist - title`, one
per line) from a 1001Tracklists.com tracklist page to the clipboard.

Works on all Chromium-based browsers (Chrome, Edge, Brave, Opera…).

## How it works

1. Open a 1001Tracklists tracklist page.
2. Click the extension icon in the toolbar.
3. Click **Copy tracklist**.
4. The clipboard now holds the list; the number of copied tracks is shown.

## Installation (developer mode)

1. Open `chrome://extensions`.
2. Enable **Developer mode** (top-right corner).
3. Click **Load unpacked** and select the `chrome-extension/` folder.

## Differences from the Firefox version

| Aspect            | Firefox (MV2)              | Chrome (MV3)                       |
| ----------------- | -------------------------- | ---------------------------------- |
| Manifest          | `manifest_version: 2`      | `manifest_version: 3`              |
| Button            | `browser_action`           | `action`                           |
| Injection         | `tabs.executeScript`       | `scripting.executeScript`          |
| Injection perm.   | (covered by `activeTab`)   | `scripting` required               |
| Injection result  | `results[0]`               | `results[0].result`                |

`extract.js` (the extraction core) is strictly identical between both versions.

## Files

| File            | Role                                                        |
| --------------- | ----------------------------------------------------------- |
| `manifest.json` | MV3 declaration (`action`, `activeTab`/`scripting`/`clipboardWrite` permissions). |
| `popup.html`    | Popup UI (button + status).                                 |
| `popup.js`      | Injects the extractor via `chrome.scripting`, copies, shows the count. |
| `extract.js`    | Script injected into the page: returns the list.            |
| `icon-48.png` / `icon-96.png` | Toolbar icons.                                |
