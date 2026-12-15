---
layout: page
title: Scissor Lift & AGV — Automated Material Handling Platform
description: Mechanical design, electronics & machining — scissor lift (load-tested >100 kg, 40 × 30 × 76 cm) with custom load-cell PCB (no HX711) and machined aluminum parts
img: assets/img/agv-cover-pair.jpg
importance: 6
category: Mechanical, Electronics
featured: true
context: "Feb–Jun 2025"
tools: ["SolidWorks", "NX", "3D printing", "Machining", "Load cell"]
---

<style>
  img[data-zoomable] { cursor: zoom-in; }
  .medium-zoom-image--opened { object-fit: contain !important; background: transparent !important; }
  .medium-zoom-overlay, .medium-zoom-image--opened { z-index: 1050; }
</style>

<style>
  .agv-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.25rem; margin: 1.5rem 0; align-items: start; }
  .agv-grid.single { grid-template-columns: minmax(0, 520px); justify-content: center; }
  .agv-fig { margin: 0; border: 1px solid rgba(128, 128, 128, 0.25); border-radius: 12px; overflow: hidden; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08); }
  .agv-fig img, .agv-fig video { display: block; width: 100%; height: 340px; object-fit: contain; background: rgba(128, 128, 128, 0.06); }
  .agv-fig.photo img { object-fit: cover; }
  .agv-fig.tall img { height: 400px; object-position: center 20%; }
  .agv-fig.auto img { height: 300px; }
  .agv-fig.auto video { height: auto; }
  .agv-fig.clip video { height: 300px; }
  .agv-fig.tall video { height: 400px; }
  .agv-fig figcaption { padding: 0.6rem 0.9rem; font-size: 0.85rem; line-height: 1.4; opacity: 0.85; border-top: 1px solid rgba(128, 128, 128, 0.2); }
</style>

**Functional scissor lift (40 × 30 × 76 cm) load-tested at over 100 kg, carrying 7 kg at the final demo — 40 % above the 5 kg requirement — with a custom load-cell conditioning PCB reading 0–5 kg without an off-the-shelf HX711.** Fourth-semester integrative challenge (team of 5) at Tec de Monterrey: SolidWorks design and motion study through CNC machining, welding and embedded control.

<div class="agv-grid">
  <figure class="agv-fig"><img data-zoomable src="{{ 'assets/img/agv-cover.jpg' | relative_url }}" alt="SolidWorks assembly of the scissor lift with tilting tray"><figcaption>Full SolidWorks assembly of the scissor lift and tilting tray.</figcaption></figure>
  <figure class="agv-fig"><img data-zoomable src="{{ 'assets/img/agv-prototype.jpg' | relative_url }}" alt="Assembled prototype with the tilting table and printed cam"><figcaption>Assembled prototype: tilting table, ABS-printed cam and gearmotor.</figcaption></figure>
  <figure class="agv-fig"><img data-zoomable src="{{ 'assets/img/agv-final-build.jpg' | relative_url }}" alt="Final lift build with load-cell scale and electronics on the tray"><figcaption>Final build: load-cell scale and electronics on the tray, welded base.</figcaption></figure>
</div>

<!-- PROJECT-SNAPSHOT:START -->
<link rel="stylesheet" href="{{ '/assets/styles/project-snapshot.css' | relative_url }}">

<nav class="pj-toc" aria-label="On this page"><span>On this page</span><a href="#overview">Overview</a><a href="#how-it-works">How it works</a><a href="#my-contribution">My contribution</a><a href="#design-at-a-glance">Design decisions</a><a href="#full-write-up">Full write-up · 3 min</a></nav>

<div class="snap" id="overview">
  <p class="snap-h">Project snapshot</p>
  <div class="snap-4">
    <div><h4>Problem</h4><p>Raise, weigh and dump a 1–5 kg load carried by a line-following AGV, with at least 25° tilt and no off-the-shelf HX711.</p></div><div><h4>My role</h4><p>Mechanical design and the load-cell board with the team of five, plus MIG welding; I machined the aluminum parts on the lathe and mill.</p></div><div><h4>Result</h4><p>Frame load-tested above 100 kg; carried 7 kg at the final demo, 40 % above the requirement.</p></div>
    <div><h4>Tools</h4><div class="snap-chips"><span>SolidWorks</span><span>Siemens NX</span><span>ESP32</span><span>Op-amps</span><span>Lathe &amp; mill</span><span>3D printing</span></div></div>
  </div>
  <div class="snap-kpis">
    <div class="snap-kpi"><b>&gt; 100 kg</b><span>frame load test</span></div><div class="snap-kpi"><b>7 kg</b><span>payload vs 5 kg required</span></div><div class="snap-kpi"><b>≥ 30°</b><span>tilt designed vs 25° required</span></div><div class="snap-kpi"><b>0.28 mm</b><span>max. arm deflection (static study)</span></div>
  </div>
</div>

## Load-cell signal chain {#how-it-works}

<div class="flow-row"><div class="flow"><div class="flow-step">Load cell<small>Wheatstone bridge, millivolts</small></div><span class="flow-arr" aria-hidden="true"></span><div class="flow-step">Differential amplifier</div><span class="flow-arr" aria-hidden="true"></span><div class="flow-step">Non-inverting amplifier</div><span class="flow-arr" aria-hidden="true"></span><div class="flow-step">RC low-pass filter</div><span class="flow-arr" aria-hidden="true"></span><div class="flow-step end">ESP32 ADC<small>0–5 kg → 0–3 V, linear</small></div></div></div>
<p class="arch-note">Built without an HX711: our amplifier board brings the bridge signal into the 3.3 V ADC range.</p>
<!-- PROJECT-SNAPSHOT:END -->

## My contribution {#my-contribution}

- <span class="who shared">Shared</span> **Mechanical design & fabrication:** the lift assembly; remodeled, validated and 3D-printed the tilting cam; ran motion studies of the mechanism; MIG welding
- <span class="who shared">Shared</span> **Electronics:** the load-cell measurement board on phenolic copper-clad board (Wheatstone bridge → amplifiers → low-pass filter → ADC)
- <span class="who me">Me</span> **Embedded:** proposed splitting control across three ESP32s; programmed the 16×2 LCD; brought up the stepper lift drive
- <span class="who me">Me</span> **Manufacturing:** turned and milled the aluminum motor coupler and the connecting rod

<div class="agv-grid">
  <figure class="agv-fig photo tall"><img data-zoomable src="{{ 'assets/img/agv-lathe-2.jpg' | relative_url }}" alt="Paulina turning on the lathe"><figcaption>Turning a part on the lathe, with the digital readout.</figcaption></figure>
  <figure class="agv-fig clip tall">
    <video src="{{ 'assets/img/agv-coupler.mp4' | relative_url }}" autoplay loop muted playsinline controls></video>
    <figcaption>Machined aluminum coupler mounted on the NEMA 17 lift motor.</figcaption>
  </figure>
</div>

<span class="who team">Team</span> Teammates led the AGV/lift control firmware, scale calibration, and base welding.

<!-- DESIGN-AT-A-GLANCE:START -->
<style>
  .dag-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0.9rem; margin: 1rem 0 1.25rem; }
  .dag-fig { margin: 0; border: 1px solid rgba(128,128,128,.25); border-radius: 10px; overflow: hidden; }
  .dag-fig img { display: block; width: 100%; height: 190px; object-fit: contain; background: rgba(128,128,128,.06); }
  .dag-fig figcaption { padding: .4rem .6rem; font-size: .78rem; line-height: 1.3; opacity: .85; border-top: 1px solid rgba(128,128,128,.2); }
  .dag-table { width: 100%; border-collapse: collapse; font-size: .9rem; margin: .5rem 0 1rem; }
  .dag-table th, .dag-table td { border: 1px solid rgba(128,128,128,.3); padding: .45rem .6rem; vertical-align: top; text-align: left; }
  .dag-table th { background: rgba(128,128,128,.08); }
  details.writeup { margin: 1.5rem 0; border: 1px solid rgba(128,128,128,.3); border-radius: 10px; padding: .6rem 1rem; }
  details.writeup > summary { cursor: pointer; font-weight: 700; font-size: 1.05rem; margin-bottom: 1.25rem; }
  details.writeup > summary + * { margin-top: 0.5rem; }
</style>

## Design at a glance

<div class="dag-grid">
  <figure class="dag-fig"><img data-zoomable src="{{ 'assets/img/agv-loadcell-circuit.png' | relative_url }}" alt="Load-cell amplifier circuit" loading="lazy"><figcaption>Load-cell amplifier circuit</figcaption></figure>
  <figure class="dag-fig"><img data-zoomable src="{{ 'assets/img/agv-displacement.png' | relative_url }}" alt="Static study: max. arm deflection 0.28 mm" loading="lazy"><figcaption>Static study: max. arm deflection 0.28 mm</figcaption></figure>
  <figure class="dag-fig"><img data-zoomable src="{{ 'assets/img/agv-lathe-2.jpg' | relative_url }}" alt="Turning the aluminium coupler" loading="lazy"><figcaption>Turning the aluminium coupler</figcaption></figure>
  <figure class="dag-fig"><img data-zoomable src="{{ 'assets/img/agv-force-voltage.png' | relative_url }}" alt="Measured scale output: linear 0&ndash;5 kg" loading="lazy"><figcaption>Measured scale output: linear 0&ndash;5 kg</figcaption></figure>
</div>

**Design decisions, from first principles**

<table class="dag-table">
  <tr><th>Decision</th><th>Engineering reasoning</th><th>Result</th></tr>
  <tr><td>Steel tube base, aluminium scissor arms</td><td>Stiffness where the loads concentrate, low moving mass in the linkage; checked with a static study before cutting metal</td><td>Frame held &gt;100 kg; 7 kg payload vs. 5 kg required</td></tr>
  <tr><td>Lead-screw lift drive</td><td>A lead screw holds the load without power; tested first with a drill as actuator to separate mechanical from electrical validation</td><td>Lift mechanism validated under load before motor integration</td></tr>
  <tr><td>Cam designed for &ge;30&deg; tilt</td><td>Margin over the 25&deg; requirement to cover friction and tolerances</td><td>Dump motion demonstrated; cracked ABS cam fixed with a bearing-supported aluminium shaft</td></tr>
  <tr><td>Own load-cell amplifier (no HX711)</td><td>A Wheatstone bridge gives only millivolts: differential + non-inverting gain and an RC low-pass bring it into the 3.3 V ADC range</td><td>Linear 0&ndash;5 kg &rarr; 0&ndash;3 V</td></tr>
</table>
<!-- DESIGN-AT-A-GLANCE:END -->

<details class="writeup" id="full-write-up" markdown="1" open>
<summary>Read the full technical write-up <span class="wu-time">≈ 3 min</span></summary>

**Challenge**

Build a scissor lift that raises, weighs, and dumps a 1–5 kg load, carried between stations by a line-following AGV. Two constraints shaped the design: the unloading tilt had to reach ≥25°, and the load cell had to be read without an off-the-shelf conditioner (HX711 not allowed).

**Design & simulation**

Before building, I checked the mechanism in simulation: an NX motion study of the scissor linkage, a static displacement check on one arm, and a SolidWorks animation of the cam-driven tilting tray.

<div class="agv-grid">
  <figure class="agv-fig clip">
    <video src="{{ 'assets/img/agv-nx-motion.mp4' | relative_url }}" autoplay loop muted playsinline controls></video>
    <figcaption>Siemens NX motion simulation of the scissor linkage (pivots and sliders).</figcaption>
  </figure>
  <figure class="agv-fig auto"><img data-zoomable src="{{ 'assets/img/agv-displacement.png' | relative_url }}" alt="SolidWorks static displacement plot of one scissor arm"><figcaption>SolidWorks Motion Study, static displacement of one scissor arm: maximum 0.28 mm at the free end.</figcaption></figure>
</div>

<div class="agv-grid single"><figure class="agv-fig auto">
  <video src="{{ 'assets/img/agv-cam-tilt.mp4' | relative_url }}" autoplay loop muted playsinline controls></video>
  <figcaption>SolidWorks animation of the tilting tray: the cam lifts one side of the tray to dump the load.</figcaption>
</figure></div>

**Electronics**

The load-cell conditioning circuit (differential amplifier, non-inverting amplifier, RC low-pass) and the 16×2 LCD brought up on a breadboard with the ESP32.

<div class="agv-grid">
  <figure class="agv-fig auto"><img data-zoomable src="{{ 'assets/img/agv-loadcell-circuit.png' | relative_url }}" alt="Load-cell signal conditioning circuit"><figcaption>Load-cell conditioning chain: differential amplifier → non-inverting amplifier → RC low-pass → ESP32 ADC (102 kΩ feedback, 1 µF).</figcaption></figure>
  <figure class="agv-fig clip">
    <video src="{{ 'assets/img/agv-lcd.mp4' | relative_url }}" autoplay loop muted playsinline controls></video>
    <figcaption>16×2 LCD bring-up on the breadboard with the ESP32.</figcaption>
  </figure>
</div>

**Tools & technologies**

- **SolidWorks:** full assembly, cam modeling, motion study
- **Siemens NX:** parametric modeling, motion simulation
- **ESP32 / ESP-IDF (C++):** 16×2 LCD control, stepper bring-up (NEMA 17, DRV8825)
- **Op-amp signal conditioning + custom PCB:** load-cell measurement chain
- **FDM printing (ABS):** cam manufacturing
- **Lathe, milling machine, tapping:** aluminum coupler and connecting rod
- **Cost estimation:** per-operation cost model with estimated machine rates, plus cutting-data calculation

**Results & lessons**

<div class="agv-grid">
  <figure class="agv-fig tall">
    <video src="{{ 'assets/img/agv-lift-demo.mp4' | relative_url }}" autoplay loop muted playsinline controls style="height: 480px"></video>
    <figcaption>The built scissor lift lowering during testing.</figcaption>
  </figure>
  <figure class="agv-fig tall">
    <video src="{{ 'assets/img/agv-moving.mp4' | relative_url }}" autoplay loop muted playsinline controls style="height: 480px"></video>
    <figcaption>The line-following AGV driving along the black tape track.</figcaption>
  </figure>
</div>

- **Structure:** base frame held >100 kg with no visible deformation — confirms the material choice (steel rectangular-tube base under a lightweight aluminum scissor structure), a large margin over the 5 kg payload
- **Payload:** the platform carried 7 kg at the final demo, 40% above the 5 kg requirement — the scissor linkage and lead-screw drive worked beyond specification
- **Footprint:** the final lift measures 40 × 30 × 76 cm, meeting the minimum footprint while adding a tilting platform and a scale on top
- **Lift drive:** the lead-screw mechanism was validated under load using a drill as the rotary actuator before the motor was integrated, separating mechanical validation from electrical validation
- **Tilt mechanism:** the cam was designed for ≥30° against a ≥25° requirement; the dump motion was demonstrated in a full-size test and a scaled prototype. When the ABS cam cracked at the motor shaft, a bearing-supported aluminum shaft on the opposite side fixed it
- **Scale:** output was linear from 0–5 kg to 0–3 V, measured in 1 kg steps, with no off-the-shelf conditioner — stays inside the ESP32's ADC range, and moving from breadboard to PCB removed shorts and loose connections
- **Outcome:** full autonomous integration was not completed — motor drivers failed from a short circuit and one AGV motor was defective

## Lessons

- **Electrical insulation is a design constraint, not an afterthought:** the motor driver failure came from a short circuit that was not caught during integration. Insulation and current limits need to be in the design checklist before any connector is made.
- **Size actuators by calculation:** the defective AGV motor was selected by recommendation rather than by torque and speed calculation. Running the numbers upfront would have caught the mismatch before the demo.
- **Mechanical validation first, electrical second:** decoupling the lead-screw test (drill as actuator) from the motor integration worked well — it found mechanical issues without adding electrical risk. That sequence is worth keeping in any future build.
- **Move from breadboard to PCB earlier:** the scale accuracy improved noticeably once the signal conditioning moved from breadboard to PCB. Doing that earlier in the timeline would have left more time for calibration.

<div class="agv-grid">
  <figure class="agv-fig auto"><img data-zoomable src="{{ 'assets/img/agv-voltage-time.png' | relative_url }}" alt="Scale output voltage versus time in 1 kg steps"><figcaption>Scale output over time, loaded in 1 kg steps (voltage in mV; the plot's axis label is a typo).</figcaption></figure>
  <figure class="agv-fig auto"><img data-zoomable src="{{ 'assets/img/agv-force-voltage.png' | relative_url }}" alt="Force versus voltage for the scale"><figcaption>Force (N) vs. voltage (mV) for 1–5 kg: monotonic and close to linear.</figcaption></figure>
</div>

</details>

**Context:** Tec de Monterrey, Feb–Jun 2025, 4th-semester integrative challenge, team of 5.
**Result:** functional scissor lift, 40 × 30 × 76 cm, base load-tested at >100 kg.
**Stack:** SolidWorks, Siemens NX, ESP32/ESP-IDF, op-amp signal conditioning, custom PCB, FDM printing, lathe/milling

<nav class="pj-next" aria-label="More projects">
  <a class="pj-p" href="{{ '/projects/endress-viscosity/' | relative_url }}"><small>← Previous</small>Endress+Hauser viscosity station</a>
  <a class="pj-all" href="{{ '/projects/#academic' | relative_url }}">All projects</a>
  <a class="pj-n" href="{{ '/projects/ecovolt-telemetry/' | relative_url }}"><small>Next →</small>EcoVolt telemetry system</a>
</nav>
<script src="{{ '/assets/js/project-nav.js' | relative_url }}" defer></script>
