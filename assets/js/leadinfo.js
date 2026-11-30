// Leadinfo tracking (company-level visitor identification), site ID LI-6B0D84D668A84.
// To turn it off, remove the <script src="/assets/js/leadinfo.js"> line from footer_text in _config.yml.
(function (l, e, a, d, i, n, f, o) {
  if (!l[i]) {
    l.GlobalLeadinfoNamespace = l.GlobalLeadinfoNamespace || [];
    l.GlobalLeadinfoNamespace.push(i);
    l[i] = function () {
      (l[i].q = l[i].q || []).push(arguments);
    };
    l[i].t = l[i].t || n;
    l[i].q = l[i].q || [];
    o = e.createElement(a);
    f = e.getElementsByTagName(a)[0];
    o.async = 1;
    o.src = d;
    f.parentNode.insertBefore(o, f);
  }
})(window, document, "script", "https://cdn.leadinfo.eu/ping.js", "leadinfo", "LI-6B0D84D668A84");
