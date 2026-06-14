# 1001Tracklists Copier — Firefox (Manifest V2)

Firefox version of the extension: copies the track list (`artist - title`, one
per line) from a 1001Tracklists.com tracklist page to the clipboard.

## How it works

1. Open a 1001Tracklists tracklist page, e.g.
   `https://www.1001tracklists.com/tracklist/d8fnr81/...`
2. Click the extension icon in the toolbar.
3. Click **Copy tracklist**.
4. The clipboard now holds the list; the number of copied tracks is shown.

Example output (excerpt):

```
Vince Watson - A Very Different World (Guy J Edit)
Miyagi ft. Allies For Everyone - Clouds (Niconé Remix)
Animal Trainer - Dharma (MULYA Remix)
...
```

Unidentified tracks appear as rendered by the site (`ID`, `ID - ID`, etc.), at
their position in the list.

## Technical details

- Each track is rendered inside a `span[id^="tr_"]`; any label (FREE, release
  name…) is a sibling node and is therefore excluded.
- Extraction uses `innerText`, which preserves the visual rendering (spaces
  around the dash, remix parentheses, accented characters).
- The tracklist content is rendered client-side, so extraction runs against the
  active tab's DOM (`activeTab` permission), not the raw HTML.

## Installation (temporary load)

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…**.
3. Select `firefox-extension/manifest.json`.

The add-on stays active until Firefox is closed.

## Permanent installation

A permanent install requires the extension to be signed by Mozilla
(addons.mozilla.org):

```bash
cd firefox-extension
web-ext lint        # validates the manifest
web-ext sign --api-key=... --api-secret=...   # produces a signed .xpi
```

## Files

| File            | Role                                                        |
| --------------- | ----------------------------------------------------------- |
| `manifest.json` | Extension declaration (MV2, `browser_action`).              |
| `popup.html`    | Popup UI (button + status).                                 |
| `popup.js`      | Injects the extractor, copies the result, shows the count.  |
| `extract.js`    | Script injected into the page: returns the list.            |
| `icon-48.png` / `icon-96.png` | Toolbar icons.                                |
