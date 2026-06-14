# 1001Tracklists Copier

A browser extension that copies the track list (`artist - title`, one per line)
from a [1001Tracklists.com](https://www.1001tracklists.com) tracklist page to the
clipboard.

Open a tracklist page, click the extension icon, click **Copy tracklist**, and
the list is in your clipboard. Unidentified tracks (`ID`, `ID - ID`) are kept in
place.

## Installation

### Firefox

1. Open `about:debugging#/runtime/this-firefox`.
2. Click **Load Temporary Add-on…**.
3. Select `firefox-extension/manifest.json`.

### Chrome (and Chromium-based browsers)

1. Open `chrome://extensions`.
2. Enable **Developer mode**.
3. Click **Load unpacked** and select the `chrome-extension/` folder.

See each folder's `README.md` for details.
