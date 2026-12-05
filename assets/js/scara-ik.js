// Interactive top view of the SCARA arm with the real link lengths (L1 = 150 mm, L2 = 110 mm).
// Inverse mode: pick a target, the arm solves the joint angles (law of cosines).
// Forward mode: set the joint angles, the page computes where the gripper ends up.
(function () {
  var root = document.getElementById("scara-ik");
  if (!root) return;
  var I18N = {
    en: {
      ok: "Reachable",
      inside: "Inside the workspace",
      out: "Outside the 50–250 mm workspace",
      tIK: "Inverse kinematics: target → joint angles",
      tFK: "Forward kinematics: joint angles → position",
      hIK: "Click or drag on the drawing to move the target. The angles come from the law of cosines; the elbow button switches between the two solutions.",
      hFK: "Move the sliders to set each joint.",
      pause: "Pause demo",
      play: "Play demo",
      up: "Elbow: up",
      down: "Elbow: down",
    },
    de: {
      ok: "Erreichbar",
      inside: "Im Arbeitsraum",
      out: "Außerhalb des Arbeitsraums (50–250 mm)",
      tIK: "Inverse Kinematik: Ziel → Gelenkwinkel",
      tFK: "Vorwärtskinematik: Gelenkwinkel → Position",
      hIK: "Auf die Zeichnung klicken oder ziehen, um das Ziel zu verschieben. Die Winkel folgen aus dem Kosinussatz; der Ellbogen-Knopf wechselt zwischen den beiden Lösungen.",
      hFK: "Mit den Schiebereglern jedes Gelenk einstellen.",
      pause: "Demo anhalten",
      play: "Demo abspielen",
      up: "Ellbogen: oben",
      down: "Ellbogen: unten",
    },
    es: {
      ok: "Alcanzable",
      inside: "Dentro del área de trabajo",
      out: "Fuera del área de trabajo (50–250 mm)",
      tIK: "Cinemática inversa: objetivo → ángulos",
      tFK: "Cinemática directa: ángulos → posición",
      hIK: "Haz clic o arrastra sobre el dibujo para mover el objetivo. Los ángulos salen de la ley de cosenos; el botón del codo cambia entre las dos soluciones.",
      hFK: "Mueve las barras para fijar cada articulación.",
      pause: "Pausar demo",
      play: "Reproducir demo",
      up: "Codo: arriba",
      down: "Codo: abajo",
    },
  };
  var T = I18N[root.getAttribute("data-lang")] || I18N.en;
  var EQ =
    " x = L<sub>1</sub>cos&theta;<sub>1</sub> + L<sub>2</sub>cos(&theta;<sub>1</sub>+&theta;<sub>2</sub>), y = L<sub>1</sub>sin&theta;<sub>1</sub> + L<sub>2</sub>sin(&theta;<sub>1</sub>+&theta;<sub>2</sub>).";
  var L1 = 150,
    L2 = 110,
    RMIN = 50,
    RMAX = 250,
    DEG = 180 / Math.PI;
  var $ = function (s) {
    return root.querySelector(s);
  };
  var svg = $("svg"),
    link1 = $(".ik-l1"),
    link2 = $(".ik-l2"),
    elbowDot = $(".ik-elbow"),
    tool = $(".ik-tool"),
    target = $(".ik-target"),
    trail = $(".ik-trail");
  var out = {
    x: $("[data-ik=x]"),
    y: $("[data-ik=y]"),
    r: $("[data-ik=r]"),
    t1: $("[data-ik=t1]"),
    t2: $("[data-ik=t2]"),
    st: $("[data-ik=status]"),
    title: $("[data-ik=title]"),
    hint: $("[data-ik=hint]"),
  };
  var s1 = $("[data-ik-slider=t1]"),
    s2 = $("[data-ik-slider=t2]");
  var btnElbow = $("[data-ik-action=elbow]"),
    btnPlay = $("[data-ik-action=play]"),
    modeBtns = root.querySelectorAll("[data-ik-mode]");
  var mode = "ik",
    elbowUp = true,
    playing = !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    visible = false;
  var demo = [
    [180, 60],
    [120, 150],
    [-40, 200],
    [-170, 90],
    [-150, -110],
    [60, -190],
    [210, -60],
  ];
  var from = demo[0],
    to = demo[1],
    di = 1,
    t0 = 0,
    DUR = 1600,
    HOLD = 700,
    last = demo[0].slice(),
    ang = [0, 0],
    fkPhase = 0;

  function fmt(v, d) {
    return (Math.round(v * Math.pow(10, d)) / Math.pow(10, d)).toFixed(d);
  }
  function fk(t1, t2) {
    var ex = L1 * Math.cos(t1),
      ey = L1 * Math.sin(t1);
    return [ex, ey, ex + L2 * Math.cos(t1 + t2), ey + L2 * Math.sin(t1 + t2)];
  }
  function ik(x, y) {
    var r = Math.hypot(x, y);
    var rc = Math.min(Math.max(r, RMIN), Math.min(RMAX, L1 + L2 - 0.001));
    var k = r > 0 ? rc / r : 1;
    var c2 = (rc * rc - L1 * L1 - L2 * L2) / (2 * L1 * L2);
    c2 = Math.max(-1, Math.min(1, c2));
    var t2 = (elbowUp ? 1 : -1) * Math.acos(c2);
    var t1 = Math.atan2(y * k, x * k) - Math.atan2(L2 * Math.sin(t2), L1 + L2 * Math.cos(t2));
    return { ok: r >= RMIN && r <= RMAX, r: r, t1: t1, t2: t2 };
  }
  function pose(t1, t2) {
    ang = [t1, t2];
    var p = fk(t1, t2);
    link1.setAttribute("x2", p[0]);
    link1.setAttribute("y2", -p[1]);
    link2.setAttribute("x1", p[0]);
    link2.setAttribute("y1", -p[1]);
    link2.setAttribute("x2", p[2]);
    link2.setAttribute("y2", -p[3]);
    elbowDot.setAttribute("cx", p[0]);
    elbowDot.setAttribute("cy", -p[1]);
    tool.setAttribute("cx", p[2]);
    tool.setAttribute("cy", -p[3]);
    out.t1.textContent = fmt(t1 * DEG, 1) + "°";
    out.t2.textContent = fmt(t2 * DEG, 1) + "°";
    return p;
  }
  function showXY(x, y, ok) {
    var r = Math.hypot(x, y);
    out.x.textContent = fmt(x, 0) + " mm";
    out.y.textContent = fmt(y, 0) + " mm";
    out.r.textContent = fmt(r, 0) + " mm";
    root.classList.toggle("ik-out", !ok);
    out.st.textContent = ok ? (mode === "ik" ? T.ok : T.inside) : T.out;
  }
  function drawIK(x, y) {
    last = [x, y];
    var s = ik(x, y);
    pose(s.t1, s.t2);
    target.setAttribute("cx", x);
    target.setAttribute("cy", -y);
    showXY(x, y, s.ok);
  }
  function drawFK(t1, t2) {
    var p = pose(t1, t2);
    var r = Math.hypot(p[2], p[3]);
    target.setAttribute("cx", p[2]);
    target.setAttribute("cy", -p[3]);
    showXY(p[2], p[3], r >= RMIN - 0.5 && r <= RMAX + 0.5);
    s1.value = Math.round(t1 * DEG);
    s2.value = Math.round(t2 * DEG);
  }
  function setMode(m) {
    mode = m;
    root.setAttribute("data-mode", m);
    modeBtns.forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-ik-mode") === m));
    });
    if (m === "ik") {
      out.title.textContent = T.tIK;
      out.hint.innerHTML = T.hIK;
      var p = fk(ang[0], ang[1]);
      drawIK(p[2], p[3]);
    } else {
      out.title.textContent = T.tFK;
      out.hint.innerHTML = T.hFK + EQ;
      drawFK(ang[0], ang[1]);
    }
    if (playing) {
      from = last.slice();
      t0 = 0;
    }
  }
  function ease(u) {
    return u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
  }
  function tick(ts) {
    if (!playing || !visible) return;
    if (mode === "ik") {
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
      drawIK(from[0] + (to[0] - from[0]) * e, from[1] + (to[1] - from[1]) * e);
    } else {
      fkPhase += 0.012;
      drawFK((Math.sin(fkPhase) * 150) / DEG, (Math.sin(fkPhase * 1.7 + 0.8) * 120) / DEG);
    }
    requestAnimationFrame(tick);
  }
  function setPlaying(p) {
    playing = p;
    btnPlay.textContent = p ? T.pause : T.play;
    if (p) {
      from = last.slice();
      t0 = 0;
      fkPhase = Math.asin(Math.max(-1, Math.min(1, (ang[0] * DEG) / 150)));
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
    if (mode !== "ik") setMode("ik");
    dragging = true;
    if (playing) setPlaying(false);
    var m = toMM(e);
    drawIK(m[0], m[1]);
  });
  svg.addEventListener("pointermove", function (e) {
    if (!dragging) return;
    var m = toMM(e);
    drawIK(m[0], m[1]);
  });
  window.addEventListener("pointerup", function () {
    dragging = false;
  });
  function onSlide() {
    if (playing) setPlaying(false);
    drawFK(s1.value / DEG, s2.value / DEG);
  }
  s1.addEventListener("input", onSlide);
  s2.addEventListener("input", onSlide);
  btnElbow.addEventListener("click", function () {
    elbowUp = !elbowUp;
    btnElbow.textContent = elbowUp ? T.up : T.down;
    drawIK(last[0], last[1]);
  });
  btnPlay.addEventListener("click", function () {
    setPlaying(!playing);
  });
  modeBtns.forEach(function (b) {
    b.addEventListener("click", function () {
      setMode(b.getAttribute("data-ik-mode"));
    });
  });
  new IntersectionObserver(function (en) {
    visible = en[0].isIntersecting;
    if (visible && playing) {
      t0 = 0;
      requestAnimationFrame(tick);
    }
  }).observe(root);
  btnPlay.textContent = playing ? T.pause : T.play;
  drawIK(demo[0][0], demo[0][1]);
  setMode("ik");
})();
