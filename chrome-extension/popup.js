/* Popup logic (Chrome, Manifest V3): injects the extractor into the active
   tab via chrome.scripting, copies the list and shows the count. */

const btn = document.getElementById("copy");
const statusEl = document.getElementById("status");

function setStatus(message, kind) {
  statusEl.textContent = message;
  statusEl.className = kind || "";
}

// Copy via the Clipboard API, falling back to execCommand for compatibility.
async function copyToClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (err) {
    // Fallback: temporary textarea + execCommand.
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(ta);
    if (!ok) throw err;
    return true;
  }
}

async function run() {
  btn.disabled = true;
  setStatus("Extracting…");

  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

    if (!tab || !/^https?:\/\/(www\.)?1001tracklists\.com\//.test(tab.url || "")) {
      setStatus("Open a 1001tracklists.com tracklist page.", "err");
      btn.disabled = false;
      return;
    }

    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      files: ["extract.js"],
    });
    const tracks = (results && results[0] && results[0].result) || [];

    if (!tracks.length) {
      setStatus("No tracks found on this page.", "err");
      btn.disabled = false;
      return;
    }

    await copyToClipboard(tracks.join("\n"));
    setStatus(
      tracks.length + (tracks.length > 1 ? " tracks copied ✓" : " track copied ✓"),
      "ok"
    );
  } catch (err) {
    setStatus("Error: " + (err && err.message ? err.message : err), "err");
  } finally {
    btn.disabled = false;
  }
}

btn.addEventListener("click", run);
