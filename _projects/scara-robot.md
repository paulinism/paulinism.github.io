---
layout: page
title: Vision-Guided SCARA Pick-and-Place Robot (4 DoF)
description: Firmware & electronics lead — 4-DOF SCARA with YOLOv11n vision (mAP 0.72), kinematics & PID in MATLAB/Simulink, 5/6 picks at ~14 s/cycle, custom Altium PCB
img: assets/img/scara.jpg.jpg
importance: 3
category: Embedded, Computer Vision
featured: true
context: "Feb–Jun 2026"
tools: ["ESP32", "Altium", "Python", "YOLOv11n", "OpenCV", "MATLAB/Simulink", "Simscape", "MQTT"]
---

<style>
  img[data-zoomable] { cursor: zoom-in; }
  .medium-zoom-image--opened { object-fit: contain !important; background: transparent !important; }
  .medium-zoom-overlay, .medium-zoom-image--opened { z-index: 1050; }
</style>

<style>
  .sc-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 1.25rem; margin: 1.5rem 0; align-items: start; }
  .sc-grid.single { grid-template-columns: minmax(0, 860px); justify-content: center; }
  .sc-fig { margin: 0; border: 1px solid rgba(128, 128, 128, 0.25); border-radius: 12px; overflow: hidden; box-shadow: 0 2px 10px rgba(0, 0, 0, 0.08); }
  .sc-fig img, .sc-fig video { display: block; width: 100%; height: auto; background: rgba(128, 128, 128, 0.06); }
  .sc-fig.tall img, .sc-fig.tall video { height: 460px; object-fit: contain; }
  .sc-fig figcaption { padding: 0.6rem 0.9rem; font-size: 0.85rem; line-height: 1.4; opacity: 0.85; border-top: 1px solid rgba(128, 128, 128, 0.2); }
  .sc-table { width: 100%; border-collapse: collapse; margin: 1rem 0 1.5rem; font-size: 0.92rem; }
  .sc-table th, .sc-table td { border: 1px solid rgba(128, 128, 128, 0.3); padding: 0.5rem 0.65rem; vertical-align: top; text-align: left; }
  .sc-table th { background: rgba(128, 128, 128, 0.08); }
</style>

**5 out of 6 pieces picked and placed correctly in the final demonstration, at approximately 14 seconds per cycle.** The robot classifies pieces by shape and colour with a YOLOv11n model (mAP@0.5 = 0.72) running on my own computer, then picks and places them autonomously — coordinates flow from Python over MQTT to C++ firmware on an ESP32.

<div class="sc-grid single">
  <figure class="sc-fig"><video src="{{ 'assets/img/scara-demo.mp4' | relative_url }}" poster="{{ 'assets/img/scara-demo-poster.jpg' | relative_url }}" autoplay muted loop playsinline></video><figcaption>Final project presentation: testing the gripper's grip, demonstrating joint control through the HMI and by sending commands directly to the MQTT broker, and explaining how the real-time vision system works.</figcaption></figure>
</div>

<!-- PROJECT-SNAPSHOT:START -->
<link rel="stylesheet" href="{{ '/assets/styles/project-snapshot.css' | relative_url }}">

<nav class="pj-toc" aria-label="On this page"><span>On this page</span><a href="#overview">Overview</a><a href="#how-it-works">How it works</a><a href="#my-contribution">My contribution</a><a href="#design-at-a-glance">Design decisions</a><a href="#full-write-up">Full write-up · 9 min</a></nav>

<div class="snap" id="overview">
  <p class="snap-h">Project snapshot</p>
  <div class="snap-4">
    <div><h4>Problem</h4><p>Sort flat pieces of five shapes and four colours inside a 25 cm workspace, with no human help.</p></div><div><h4>My role</h4><p>Computer vision, YOLO training, control PCB, and kinematics and PID in MATLAB/Simulink, in a team of four.</p></div><div><h4>Result</h4><p>5 of 6 pieces picked and placed correctly in the final demo, at about 14 s per cycle.</p></div>
    <div><h4>Tools</h4><div class="snap-chips"><span>Python</span><span>OpenCV</span><span>YOLOv11n</span><span>ESP32</span><span>Altium</span><span>MATLAB/Simulink</span><span>Simscape</span><span>MQTT</span></div></div>
  </div>
  <div class="snap-kpis">
    <div class="snap-kpi"><b>5 / 6</b><span>pieces sorted in the final demo</span></div><div class="snap-kpi"><b>~14 s</b><span>per pick-and-place cycle</span></div><div class="snap-kpi"><b>0.72</b><span>mAP@0.5 of the YOLOv11n model</span></div><div class="snap-kpi"><b>30 min</b><span>to label the dataset instead of 3–4 h</span></div>
  </div>
</div>

## From camera to gripper {#how-it-works}

<div class="arch">
  <div class="arch-col">
    <h4>Vision (PC)</h4>
    <div class="arch-box">Overhead camera<small>500 mm above, 1280 × 720 frame</small></div>
    <div class="arch-box">ArUco homography<small>image pixels to robot millimetres</small></div>
    <div class="arch-box">OpenCV + YOLOv11n<small>shape, colour and grip angle</small></div>
  </div>
  <div class="arch-arrow" aria-hidden="true"></div>
  <div class="arch-core">
    <b>ESP32 control board</b>
    My Altium PCB<br>C++ firmware: inverse kinematics, homing
    <div class="arch-box">MQTT message<small>shape, colour, x, y, angle</small></div>
  </div>
  <div class="arch-arrow" aria-hidden="true"></div>
  <div class="arch-col">
    <h4>Robot</h4>
    <div class="arch-box">Shoulder and elbow<small>NEMA 17 steppers</small></div>
    <div class="arch-box">Vertical stage<small>lead screw, DC motor with encoder</small></div>
    <div class="arch-box">Wrist and gripper<small>AS5600 encoder, servo</small></div>
  </div>
</div>
<p class="arch-note">Each detected piece travels from the PC to the robot as one MQTT message.</p>
<style>
  .ik { border: 1px solid rgba(128,128,128,.3); border-radius: 12px; padding: 1rem; margin: 1.25rem 0 1.75rem; display: grid; grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr); gap: 1.2rem; align-items: center; }
  .ik svg { width: 100%; height: auto; max-height: 440px; touch-action: manipulation; cursor: crosshair; user-select: none; }
  .ik-ring { fill: var(--global-theme-color); fill-opacity: .07; fill-rule: evenodd; stroke: var(--global-theme-color); stroke-opacity: .45; stroke-dasharray: 6 5; stroke-width: 1.5; }
  .ik-grid line { stroke: rgba(128,128,128,.35); stroke-width: 1; }
  .ik-grid text { fill: currentColor; opacity: .55; font-size: 12px; }
  .ik-l1, .ik-l2 { stroke: var(--global-theme-color); stroke-width: 16; stroke-linecap: round; }
  .ik-l2 { stroke-opacity: .75; }
  .ik-base { fill: var(--global-text-color); }
  .ik-elbow, .ik-tool { fill: var(--global-bg-color); stroke: var(--global-text-color); stroke-width: 3; }
  .ik-target { fill: none; stroke: #2e9e5b; stroke-width: 3; }
  .ik-out .ik-target { stroke: #d33; }
  .ik h4 { font-size: .8rem; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; opacity: .7; margin: 0 0 .5rem; }
  .ik dl { display: grid; grid-template-columns: auto 1fr; gap: .25rem .9rem; margin: 0 0 .7rem; font-size: .92rem; }
  .ik dt { opacity: .7; font-weight: 600; }
  .ik dd { margin: 0; font-variant-numeric: tabular-nums; font-weight: 700; }
  .ik-status { font-weight: 700; color: #2e9e5b; margin: 0 0 .8rem; }
  .ik-out .ik-status { color: #d33; }
  .ik-btns { display: flex; flex-wrap: wrap; gap: .4rem; margin-bottom: .7rem; }
  .ik-btns button { font-size: .82rem; font-weight: 600; padding: .3rem .8rem; border-radius: 999px; border: 1px solid var(--global-theme-color); background: none; color: var(--global-theme-color); cursor: pointer; }
  .ik-hint { font-size: .8rem; opacity: .7; margin: 0; line-height: 1.4; }
  @media (max-width: 760px) { .ik { grid-template-columns: minmax(0, 1fr); } }
</style>

<div class="ik" id="scara-ik">
  <svg viewBox="-270 -270 540 540" role="img" aria-label="Top view of the SCARA arm reaching a target with inverse kinematics">
    <path class="ik-ring" d="M 250 0 A 250 250 0 1 0 -250 0 A 250 250 0 1 0 250 0 Z M 50 0 A 50 50 0 1 1 -50 0 A 50 50 0 1 1 50 0 Z"></path>
    <g class="ik-grid"><line x1="-260" y1="0" x2="260" y2="0"></line><line x1="0" y1="-260" x2="0" y2="260"></line><text x="200" y="-8">250 mm</text><text x="54" y="-8">50</text></g>
    <line class="ik-l1" x1="0" y1="0" x2="150" y2="0"></line>
    <line class="ik-l2" x1="150" y1="0" x2="260" y2="0"></line>
    <circle class="ik-base" r="14"></circle>
    <circle class="ik-elbow" r="9" cx="150"></circle>
    <circle class="ik-tool" r="7" cx="260"></circle>
    <circle class="ik-target" r="13" cx="180"></circle>
  </svg>
  <div>
    <h4>Inverse kinematics, live</h4>
    <dl>
      <dt>Target x</dt><dd data-ik="x">–</dd>
      <dt>Target y</dt><dd data-ik="y">–</dd>
      <dt>Radius</dt><dd data-ik="r">–</dd>
      <dt>&theta;<sub>1</sub> shoulder</dt><dd data-ik="t1">–</dd>
      <dt>&theta;<sub>2</sub> elbow</dt><dd data-ik="t2">–</dd>
    </dl>
    <p class="ik-status" data-ik="status" aria-live="polite"></p>
    <div class="ik-btns"><button type="button" data-ik-action="play">Pause demo</button><button type="button" data-ik-action="elbow">Elbow: up</button></div>
    <p class="ik-hint">Click or drag on the drawing to move the target. Top view to scale: L<sub>1</sub> = 150 mm, L<sub>2</sub> = 110 mm, law of cosines; joint limits not drawn.</p>
  </div>
</div>
<script src="{{ '/assets/js/scara-ik.js' | relative_url }}" defer></script>
<!-- PROJECT-SNAPSHOT:END -->

## My contribution {#my-contribution}

- <span class="who me">Me</span> **Computer vision:** the classical OpenCV pipeline (edge detection, HSV segmentation, shape classification, grip angle) and its integration with the robot over MQTT
- <span class="who me">Me</span> **Pixel-to-robot coordinates:** the ArUco homography that converts image pixels into robot millimetres
- <span class="who me">Me</span> **Machine learning:** the YOLOv11n workflow: automatic pre-annotation, dataset split, training and evaluation
- <span class="who me">Me</span> **PCB design:** the single-layer control board in Altium Designer (ESP32, stepper and DC drivers, encoders, power distribution)
- <span class="who me">Me</span> **Kinematics & control:** my own forward and inverse kinematics in MATLAB (each member derived them individually) and PID joint control in Simulink; with the team, Simulink and Simscape Multibody models of the gantry robot
- <span class="who team">Team</span> **Shared work:** breadboard prototype, motor and driver selection, and the homing sensors — the Z-axis limit switch and the AS5600 on the wrist, validated against known reference angles; the MQTT link between the vision host, the broker and the ESP32; co-author of the robot datasheet

<span class="who team">Team</span> Teammates built the C++ kinematics and firmware architecture on the ESP32, the MATLAB App Designer HMI, the final Simscape model of the SCARA and the mechanical structure.

<!-- DESIGN-AT-A-GLANCE:START -->
<style>
  .dag-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 0.9rem; margin: 1rem 0 1.25rem; }
  .dag-fig { margin: 0; border: 1px solid rgba(128,128,128,.25); border-radius: 10px; overflow: hidden; }
  .dag-fig img { display: block; width: 100%; height: 190px; object-fit: contain; background: rgba(128,128,128,.06); }
  .dag-fig figcaption { padding: .4rem .6rem; font-size: .78rem; line-height: 1.3; opacity: .85; border-top: 1px solid rgba(128,128,128,.2); }
  .dag-table { width: 100%; border-collapse: collapse; font-size: .9rem; margin: .5rem 0 1rem; }
  .dag-table th, .dag-table td { border: 1px solid rgba(128,128,128,.3); padding: .45rem .6rem; vertical-align: top; text-align: left; }
  .dag-table th { background: rgba(128,128,128,.08); }
  .pj-toc { display: flex; flex-wrap: wrap; align-items: center; gap: .35rem .5rem; margin: 1.25rem 0 0; font-size: .85rem; }
  .pj-toc span { font-weight: 800; font-size: .72rem; letter-spacing: .08em; text-transform: uppercase; opacity: .65; margin-right: .2rem; }
  .pj-toc a { padding: .2rem .7rem; border-radius: 999px; border: 1px solid rgba(128,128,128,.4); text-decoration: none; }
  .pj-toc a:hover { border-color: var(--global-theme-color); }
  .who { display: inline-block; font-size: .68rem; font-weight: 800; letter-spacing: .05em; text-transform: uppercase; padding: .05rem .45rem; border-radius: 4px; margin-right: .35rem; vertical-align: .1em; }
  .who.me { background: var(--global-theme-color); color: var(--global-bg-color); }
  .who.team { border: 1px solid rgba(128,128,128,.6); opacity: .85; }
  .wu-time { font-weight: 500; font-size: .85rem; opacity: .65; margin-left: .4rem; }
  .pj-next { display: grid; grid-template-columns: 1fr auto 1fr; gap: .8rem; align-items: center; margin: 3rem 0 1rem; }
  .pj-next a { border: 1px solid rgba(128,128,128,.35); border-radius: 10px; padding: .6rem .9rem; text-decoration: none; font-size: .9rem; line-height: 1.3; }
  .pj-next a small { display: block; font-size: .72rem; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; opacity: .6; }
  .pj-next .pj-all { text-align: center; }
  .pj-next .pj-n { text-align: right; }
  @media (max-width: 640px) { .pj-next { grid-template-columns: 1fr 1fr; } .pj-next .pj-all { grid-column: 1 / -1; order: 3; } }
  details.writeup { margin: 1.5rem 0; border: 1px solid rgba(128,128,128,.3); border-radius: 10px; padding: .6rem 1rem; }
  details.writeup > summary { cursor: pointer; font-weight: 700; font-size: 1.05rem; margin-bottom: 1.25rem; }
  details.writeup > summary + * { margin-top: 0.5rem; }
</style>

## Design at a glance

<div class="dag-grid">
  <figure class="dag-fig"><img data-zoomable src="{{ 'assets/img/scara-cad.png' | relative_url }}" alt="CAD model (4 DoF)" loading="lazy"><figcaption>CAD model (4 DoF)</figcaption></figure>
  <figure class="dag-fig"><img data-zoomable src="{{ 'assets/img/scara-workspace.png' | relative_url }}" alt="Reachable workspace 50&ndash;250 mm" loading="lazy"><figcaption>Reachable workspace 50&ndash;250 mm</figcaption></figure>
  <figure class="dag-fig"><img data-zoomable src="{{ 'assets/img/scara-pcb-3d.png' | relative_url }}" alt="Control PCB, 3D view (Altium)" loading="lazy"><figcaption>Control PCB, 3D view (Altium)</figcaption></figure>
  <figure class="dag-fig"><img data-zoomable src="{{ 'assets/img/scara-cv-detection.jpg' | relative_url }}" alt="Shape/colour detection" loading="lazy"><figcaption>Shape/colour detection</figcaption></figure>
</div>

**Design decisions, from first principles**

<table class="dag-table">
  <tr><th>Decision</th><th>Engineering reasoning</th><th>Result</th></tr>
  <tr><td>All joint axes vertical</td><td>Decouples the problem: planar position from shoulder and elbow, height from the Z stage; inverse kinematics in closed form with the law of cosines</td><td>Forward kinematics mean error 4.0 mm, inverse 6.9 mm</td></tr>
  <tr><td>L1 = 150 mm, L2 = 110 mm</td><td>Annular workspace from |L1&minus;L2| to L1+L2 covers the 25 cm task radius</td><td>Reachable area 50&ndash;250 mm from the base</td></tr>
  <tr><td>Steppers on J1/J2, absolute encoder on the wrist, limit-switch homing</td><td>Steppers give position without feedback, so accuracy depends on a correct home reference</td><td>Homing identified as the main error source</td></tr>
  <tr><td>YOLOv11n on top of the HSV pipeline</td><td>HSV thresholds shift with lighting; a trained detector is more robust</td><td>mAP@0.5 = 0.72; 5 of 6 parts sorted, ~14 s/cycle</td></tr>
</table>
<!-- DESIGN-AT-A-GLANCE:END -->

<details class="writeup" id="full-write-up" markdown="1">
<summary>Read the full technical write-up <span class="wu-time">≈ 9 min</span></summary>

**Challenge**

Identify, pick and place flat pieces that differ in shape, colour and orientation inside a 25 cm-radius workspace, and sort each one into its designated area without human intervention. The pieces come in five shapes (square, circle, triangle, cross, pentagon) and four colours. The arm has two revolute joints driven by NEMA 17 steppers (shoulder and elbow), a lead-screw vertical stage driven by a DC motor with encoder, a wrist closed around an AS5600 absolute encoder and a servo gripper, built in PETG with aluminium bars. Design and Development of Robots, Tec de Monterrey, team of four.

**Computer vision**

A smartphone mounted 500 mm above the workspace, optical axis vertical, streams to the PC; a script captures one frame at 1280 × 720 px. Four ArUco markers at known corners of a 562 × 562 mm area define a homography from image pixels to robot millimetres.

<div class="sc-grid">
  <figure class="sc-fig tall"><img data-zoomable src="{{ 'assets/img/scara-camera.jpg' | relative_url }}" alt="Overhead camera setup"><figcaption>Overhead camera 500 mm above the workspace, with the ArUco markers at the corners.</figcaption></figure>
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/scara-cv-homography.jpg' | relative_url }}" alt="ArUco markers detected for the homography"><figcaption>ArUco detection: the marker centroids (red) define the pixel-to-millimetre homography.</figcaption></figure>
</div>

The classical pipeline builds an edge map (Gaussian blur, Laplacian, Otsu), segments each colour in HSV (red needs two hue ranges because hue wraps around) and splits touching pieces with a watershed. Shapes are classified by solidity, convexity deficit and circularity: the cross is caught first because it is the only non-convex piece, and the others are decided by a vote of `approxPolyDP` at three tolerances. The grip angle comes from the minimum-area rectangle, adjusted to each shape's symmetry so the wrist turns as little as possible, and every piece is published over MQTT as `shape, colour, x, y, angle`.

<div class="sc-grid">
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/scara-cv-detection.jpg' | relative_url }}" alt="Classified shapes on the workspace"><figcaption>Final detection: each piece labelled with its ID, shape and colour.</figcaption></figure>
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/scara-cv-grip.jpg' | relative_url }}" alt="Grip angles overlaid on the workspace"><figcaption>Grip angles computed for each piece, using its symmetry to minimise wrist travel.</figcaption></figure>
</div>

Because HSV thresholds are sensitive to lighting and to close colours, I trained a YOLOv11n detector on images of the real workspace (16 classes, 80/20 split, 50 epochs). The classical pipeline pre-annotated every image, so labelling took about 30 minutes instead of 3–4 hours. The model reached mAP@0.5 = 0.72; the weakest classes were the crosses, which had only 62–94 examples against 1,580 for the blue square — the class imbalance, not the model, is the main limit.

<div class="sc-grid">
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/scara-yolo-preannot.jpg' | relative_url }}" alt="Training image of the workspace"><figcaption>Training image captured on the real workspace, with pieces in varied positions, orientations and colours.</figcaption></figure>
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/scara-yolo-loss.png' | relative_url }}" alt="YOLOv11n loss and mAP curves"><figcaption>Training and validation losses and mAP over 50 epochs.</figcaption></figure>
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/scara-yolo-confusion.png' | relative_url }}" alt="Normalised confusion matrix"><figcaption>Normalised confusion matrix: green pieces are recognised best, crosses worst.</figcaption></figure>
</div>

**Kinematics & mechanism**

All four joint axes are vertical, so the problem splits cleanly: the planar position depends only on the shoulder and elbow, the height only on the vertical stage, and the tool angle is the sum of the three rotations. Forward kinematics chain four Denavit–Hartenberg transforms; inverse kinematics use the law of cosines for the two-link arm (L1 = 150 mm, L2 = 110 mm), give an elbow-up and an elbow-down solution and keep the one closest to the current pose. A target is reachable only between 50 and 250 mm from the base.

<div class="sc-grid">
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/scara-cad.png' | relative_url }}" alt="CAD model of the SCARA robot"><figcaption>CAD model of the robot.</figcaption></figure>
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/scara-workspace.png' | relative_url }}" alt="Reachable workspace"><figcaption>Top view of the reachable workspace (250 mm radius).</figcaption></figure>
  <figure class="sc-fig"><video src="{{ 'assets/img/scara-simscape.mp4' | relative_url }}" poster="{{ 'assets/img/scara-simscape-poster.jpg' | relative_url }}" autoplay muted loop playsinline></video><figcaption>Simscape Multibody model of the SCARA, built from the CAD geometry, with PID control of the two planar joints (final version by a teammate).</figcaption></figure>
</div>

Before the SCARA, the team modelled other manipulators to study motion and control. For a gantry with a 1-DOF arm we derived the equations of motion with Euler–Lagrange and built the model twice — from the equations in Simulink and in Simscape Multibody — with PID loops for the cart position and the arm angle. Both agreed on the overall behaviour, including the small jiggle at the end of each move caused by the coupling between cart and arm.

<div class="sc-grid">
  <figure class="sc-fig"><video src="{{ 'assets/img/sim-gantry.mp4' | relative_url }}" poster="{{ 'assets/img/sim-gantry-poster.jpg' | relative_url }}" autoplay muted loop playsinline></video><figcaption>Gantry robot simulation (team coursework).</figcaption></figure>
  <figure class="sc-fig"><video src="{{ 'assets/img/sim-arm.mp4' | relative_url }}" poster="{{ 'assets/img/sim-arm-poster.jpg' | relative_url }}" autoplay muted loop playsinline></video><figcaption>Industrial arm simulation (team coursework).</figcaption></figure>
</div>
<div class="sc-grid">
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/gantry-simulink.jpg' | relative_url }}" alt="Simulink block diagram of the gantry robot model"><figcaption>Simulink model of the gantry: the nonlinear state equations in a MATLAB Function block, two PID loops (x and θ) and scopes, with step references (left) and sinusoidal references (right).</figcaption></figure>
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/gantry-simscape-top.jpg' | relative_url }}" alt="Top-level Simscape model with the gantry and arm subsystems"><figcaption>Top level of the Simscape model: the gantry subsystem (rail, cart and arm) and the robot arm subsystem, each driven by a motion reference and logged to scopes.</figcaption></figure>
</div>
<div class="sc-grid">
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/gantry-simscape-diagram.jpg' | relative_url }}" alt="Simscape Multibody connection diagram for the gantry robot"><figcaption>Simscape Multibody connection diagram: the gantry and arm subsystems, the motion references, and the same PID loops as the analytical model for comparison.</figcaption></figure>
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/gantry-simscape-outputs.jpg' | relative_url }}" alt="Simscape outputs: angle, angular velocity, torque and control signal"><figcaption>Simscape outputs: arm angle θ against its reference, angular velocity, output torque and PID control signal. The control signal overshoots at the start of each step and then settles.</figcaption></figure>
</div>

**Electronics & PCB**

The control board integrates the ESP32, two DRV8825 drivers for the steppers, a TB6612FNG for the DC motors, the encoder and sensor connectors and the power distribution. Single-layer was a manufacturing constraint, so placement and routing were planned to avoid crossings, and polygon pours carry power and ground to reduce the voltage drop between drivers and supply. The board was completed but not integrated: in the last weeks the team prioritised debugging mechanics, control and vision, and the demo ran from the breadboard electronics.

<div class="sc-grid">
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/scara-schematic.png' | relative_url }}" alt="Control board schematic"><figcaption>Schematic: ESP32, stepper drivers, DC motor driver and connectors.</figcaption></figure>
  <figure class="sc-fig tall"><img data-zoomable src="{{ 'assets/img/scara-pcb-layout.png' | relative_url }}" alt="Single-layer PCB layout"><figcaption>Single-layer layout with power polygon pours.</figcaption></figure>
  <figure class="sc-fig tall"><img data-zoomable src="{{ 'assets/img/scara-pcb-3d.png' | relative_url }}" alt="3D view of the PCB"><figcaption>3D view of the board.</figcaption></figure>
</div>

**HMI & integration**

The vision host, the ESP32 and the HMI never talk directly: they publish and subscribe through a Mosquitto broker, so each part can run on a different machine — during tests the robot was even operated from another city. In pick-and-place mode the ESP32 solves the inverse kinematics, approaches 30 mm above the piece, descends, grips, lifts and places it.

<div class="sc-grid">
  <figure class="sc-fig"><img data-zoomable src="{{ 'assets/img/scara-hmi.png' | relative_url }}" alt="HMI teach pendant"><figcaption>HMI teach pendant (built by a teammate).</figcaption></figure>
  <figure class="sc-fig tall"><video src="{{ 'assets/img/scara-pick.mp4' | relative_url }}" poster="{{ 'assets/img/scara-pick-poster.jpg' | relative_url }}" autoplay muted loop playsinline></video><figcaption>Gripper picking up a blue square.</figcaption></figure>
</div>
<div class="sc-grid">
  <figure class="sc-fig tall"><video src="{{ 'assets/img/scara-mqtt-joint.mp4' | relative_url }}" poster="{{ 'assets/img/scara-mqtt-joint-poster.jpg' | relative_url }}" autoplay muted loop playsinline></video><figcaption>Shoulder joint rotating via MQTT command during early integration — arm links not yet attached.</figcaption></figure>
  <figure class="sc-fig tall"><video src="{{ 'assets/img/scara-mqtt-zaxis.mp4' | relative_url }}" poster="{{ 'assets/img/scara-mqtt-zaxis-poster.jpg' | relative_url }}" autoplay muted loop playsinline></video><figcaption>Z-axis movement test during sensor integration — limit switch and encoder triggering validated at this stage.</figcaption></figure>
  <figure class="sc-fig"><video src="{{ 'assets/img/scara-mqtt-hmi.mp4' | relative_url }}" poster="{{ 'assets/img/scara-mqtt-hmi-poster.jpg' | relative_url }}" autoplay muted loop playsinline></video><figcaption>Bench session with HMI SCARA interface visible: joint jog commands sent over MQTT from MATLAB to the ESP32.</figcaption></figure>
</div>

**Tools & technologies**

- **Python, OpenCV, YOLOv11n, LabelImg:** vision pipeline, homography, dataset tooling
- **ESP32 (C++, ESP-IDF, PlatformIO, FreeRTOS):** firmware; MQTT over Wi-Fi with a Mosquitto broker
- **Altium Designer:** single-layer control board
- **MATLAB, Simulink, Simscape Multibody:** kinematics, PID joint control, multibody simulation

**Results & lessons**

- **Pick-and-place:** 5 of 6 pieces placed correctly, about 14 s per cycle
- **Accuracy:** forward kinematics mean error 4.0 mm (calipers, 3 poses); inverse kinematics 6.9 mm mean, 8.6 mm max (5 targets); vision localisation about 15 mm
- **Robust link:** control restored about 2 s after a Wi-Fi drop
- **Homing dominates accuracy:** the steppers have no position feedback, so every session depended on a correct home reference; belt backlash and printed couplings were the main mechanical error sources
- **Vision-to-gripper offset:** most failed picks came from the offset between the estimated piece centre and the real gripper centre; better lens calibration is the next fix
- **Small validation set:** six attempts are an indication, not a measured success rate
- **Next steps:** more images for the under-represented classes, integrate the PCB and close the loop on the stepper joints

</details>

**Stack:** Python, OpenCV, NumPy, Ultralytics YOLOv11n, LabelImg · ESP32, C++ (ESP-IDF, PlatformIO), FreeRTOS · MQTT (Mosquitto), I²C · Altium Designer · MATLAB, Simulink, Simscape Multibody

<nav class="pj-next" aria-label="More projects">
  <a class="pj-p" href="{{ '/projects/orza-digital-twin/' | relative_url }}"><small>← Previous</small>ORZA Tech digital twin</a>
  <a class="pj-all" href="{{ '/projects/#academic' | relative_url }}">All projects</a>
  <a class="pj-n" href="{{ '/projects/endress-viscosity/' | relative_url }}"><small>Next →</small>Endress+Hauser viscosity station</a>
</nav>
<script src="{{ '/assets/js/project-nav.js' | relative_url }}" defer></script>
