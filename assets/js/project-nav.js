// Project pages: open the collapsed write-up when a link or the URL points inside it.
(function () {
  function openFor(hash) {
    if (!hash || hash.length < 2) return;
    var el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return;
    var d = el.tagName === "DETAILS" ? el : el.closest("details");
    if (d && !d.open) {
      d.open = true;
      requestAnimationFrame(function () {
        el.scrollIntoView();
      });
    }
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (a) openFor(a.getAttribute("href"));
  });
  window.addEventListener("hashchange", function () {
    openFor(location.hash);
  });
  if (document.readyState === "loading")
    document.addEventListener("DOMContentLoaded", function () {
      openFor(location.hash);
    });
  else openFor(location.hash);
})();
