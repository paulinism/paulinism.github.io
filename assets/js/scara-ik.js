// Interactive top view of the SCARA arm: inverse kinematics with the real link lengths.
// L1 = 150 mm, L2 = 110 mm; stated reachable ring 50-250 mm from the base.
(function () {
  var root = document.getElementById("scara-ik");
  if (!root) return;
  var L1 = 150,
    L2 = 110,
    RMIN = 50,
    RMAX = 250;
  var svg = root.querySelector("svg");
  var link1 = root.querySelector(".ik-l1"),
    link2 = root.querySelector(".ik-l2");
  var elbow = root.querySelector(".ik-elbow"),
    tool = root.querySelector(".ik-tool"),
    target = root.querySelector(".ik-target");
  var out = {
    x: root.querySelector("[data-ik=x]"),
    y: root.querySelector("[data-ik=y]"),
    r: root.querySelector("[data-ik=r]"),
    t1: root.querySelector("[data-ik=t1]"),
    t2: root.querySelector("[data-ik=t2]"),
    st: root.querySelector("[data-ik=status]"),
  };
  var btnElbow = root.querySelector("[data-ik-action=elbow]"),
    btnPlay = root.querySelector("[data-ik-action=play]");
  var elbowUp = true,
    playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    visible = false;
  // Demo targets (mm), roughly where pieces lie in the workspace
  var demo = [
    [180, 60],
    [120, 150],
    [-40, 200],
    [-170, 90],
    [-150, -110],
    [60, -190],
    [210, -60],
  ];
  var cur = [180, 60],
    from = cur.slice(),
    to = demo[1],
    di = 1,
    t0 = 0,
    DUR = 1600,
    HOLD = 700,
    last = cur.slice();

  function fmt(v, d) {
    return (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
  }
  function solve(x, y) {
    var r = Math.hypot(x, y);
    var ok = r >= RMIN && r <= RMAX;
    // clamp onto the ring so the arm still points at the target
    var rc = Math.min(Math.max(r, RMIN), Math.min(RMAX, L1 + L2 - 0.001));
    var k = r > 0 ? rc / r : 1;
    var xc = x * k,
      yc = y * k;
    var c2 = (rc * rc - L1 * L1 - L2 * L2) / (2 * L1 * L2);
    c2 = Math.max(-1, Math.min(1, c2));
    var t2 = (elbowUp ? 1 : -1) * Math.acos(c2);
    var t1 = Math.atan2(yc, xc) - Math.atan2(L2 * Math.sin(t2), L1 + L2 * Math.cos(t2));
    return { ok: ok, r: r, t1: t1, t2: t2 };
  }
  function draw(x, y) {
    last = [x, y];
    var s = solve(x, y);
    var ex = L1 * Math.cos(s.t1),
      ey = L1 * Math.sin(s.t1);
    var tx = ex + L2 * Math.cos(s.t1 + s.t2),
      ty = ey + L2 * Math.sin(s.t1 + s.t2);
    // SVG y axis points down: flip
    link1.setAttribute("x2", ex);
    link1.setAttribute("y2", -ey);
    link2.setAttribute("x1", ex);
    link2.setAttribute("y1", -ey);
    link2.setAttribute("x2", tx);
    link2.setAttribute("y2", -ty);
    elbow.setAttribute("cx", ex);
    elbow.setAttribute("cy", -ey);
    tool.setAttribute("cx", tx);
    tool.setAttribute("cy", -ty);
    target.setAttribute("cx", x);
    target.setAttribute("cy", -y);
    root.classList.toggle("ik-out", !s.ok);
    out.x.textContent = fmt(x, 0) + " mm";
    out.y.textContent = fmt(y, 0) + " mm";
    out.r.textContent = fmt(s.r, 0) + " mm";
    out.t1.textContent = fmt((s.t1 * 180) / Math.PI, 1) + "°";
    out.t2.textContent = fmt((s.t2 * 180) / Math.PI, 1) + "°";
    out.st.textContent = s.ok ? "Reachable" : "Out of reach (50–250 mm)";
  }
  function ease(u) {
    return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  }
  function tick(ts) {
    if (!playing || !visible) return;
    if (!t0) t0 = ts;
    var u = (ts - t0) / DUR;
    if (u >= 1 + HOLD / DUR) {
      from = to;
      di = (di + 1) % demo.length;
      to = demo[di];
      t0 = ts;
      u = 0;
    }
    var e = ease(Math.min(u, 1));
    cur = [from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e];
    draw(cur[0], cur[1]);
    requestAnimationFrame(tick);
  }
  function setPlaying(p) {
    playing = p;
    btnPlay.textContent = p ? "Pause demo" : "Play demo";
    btnPlay.setAttribute("aria-pressed", String(!p));
    if (p) {
      from = last.slice();
      t0 = 0;
      requestAnimationFrame(tick);
    }
  }
  function toMM(evt) {
    var pt = svg.createSVGPoint();
    pt.x = evt.clientX;
    pt.y = evt.clientY;
    var p = pt.matrixTransform(svg.getScreenCTM().inverse());
    return [p.x, -p.y];
  }
  var dragging = false;
  svg.addEventListener("pointerdown", function (e) {
    dragging = true;
    if (playing) setPlaying(false);
    var m = toMM(e);
    draw(m[0], m[1]);
  });
  svg.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var m = toMM(e);
    draw(m[0], m[1]);
  });
  window.addEventListener("pointerup", function () {
    dragging = false;
  });
  btnElbow.addEventListener("click", function () {
    elbowUp = !elbowUp;
    btnElbow.textContent = elbowUp ? "Elbow-up solution" : "Elbow-down solution";
    draw(last[0], last[1]);
  });
  btnPlay.addEventListener("click", function () {
    setPlaying(!playing);
  });
  new IntersectionObserver(function (en) {
    visible = en[0].isIntersecting;
    if (visible && playing) {
      t0 = 0;
      requestAnimationFrame(tick);
    }
  }).observe(root);
  btnPlay.textContent = playing ? "Pause demo" : "Play demo";
  draw(cur[0], cur[1]);
})();
