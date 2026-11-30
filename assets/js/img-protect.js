// Basic image protection for paulinism.github.io
// Blocks right-click "Save/Copy image", dragging images out of the page,
// the long-press save menu on phones and the download button on videos.
// Text (e-mail, phone, links) can still be selected and copied.
// Note: no website can fully stop screenshots or someone reading the page source.
(function () {
  var MEDIA = "img, video, picture, svg image, .medium-zoom-image, .medium-zoom-overlay";

  var css =
    "img, video, .medium-zoom-image { -webkit-user-drag: none; user-drag: none; -webkit-user-select: none; user-select: none; -webkit-touch-callout: none; }";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  function isMedia(el) {
    return el && el.closest && el.closest(MEDIA);
  }

  // Right-click menu (Save image as…, Copy image)
  document.addEventListener(
    "contextmenu",
    function (e) {
      if (isMedia(e.target)) e.preventDefault();
    },
    true
  );

  // Dragging an image to the desktop or another tab
  document.addEventListener(
    "dragstart",
    function (e) {
      if (isMedia(e.target)) e.preventDefault();
    },
    true
  );

  // Copying a selection that contains images keeps only the text
  document.addEventListener("copy", function (e) {
    var sel = window.getSelection && window.getSelection();
    if (!sel || sel.rangeCount === 0 || !e.clipboardData) return;
    var frag = sel.getRangeAt(0).cloneContents();
    if (!frag.querySelector || !frag.querySelector("img, video")) return;
    e.clipboardData.setData("text/plain", sel.toString());
    e.preventDefault();
  });

  // Hide the download button and picture-in-picture on videos
  function lockVideos() {
    var vids = document.querySelectorAll("video");
    for (var i = 0; i < vids.length; i++) {
      vids[i].setAttribute("controlsList", "nodownload noplaybackrate");
      vids[i].setAttribute("disablePictureInPicture", "");
      vids[i].disablePictureInPicture = true;
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", lockVideos);
  else lockVideos();
})();
