/*
 * Script injected into the active 1001Tracklists page.
 * Returns the track list as "artist - title", one entry each.
 * The value of the last expression is returned to chrome.scripting.executeScript.
 */
(function () {
  // Normalize whitespace (non-breaking, repeated) without touching the rest.
  function norm(s) {
    return (s || "")
      .replace(/ /g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  // Each track is rendered in a <span id="tr_...">; any label
  // (FREE, release name...) is a sibling span, so it is excluded by design.
  var spans = document.querySelectorAll('span[id^="tr_"]');
  var tracks = [];

  spans.forEach(function (span) {
    // innerText preserves the visual rendering (spaces around the dash, parentheses).
    var txt = norm(span.innerText);
    if (txt) tracks.push(txt);
  });

  return tracks;
})();
