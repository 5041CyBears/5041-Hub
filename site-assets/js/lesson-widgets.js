/* Interactive labs used by lesson content files: { type: "widget", name: "..." } */
window.LessonWidgets = (function () {
  "use strict";

  function slider(el, label, min, max, step, value, format, onchange) {
    const id = "w" + Math.random().toString(36).slice(2);
    const out = el("output", { for: id }, format(value));
    const input = el("input", { type: "range", id, min, max, step, value, oninput: () => {
      out.textContent = format(Number(input.value));
      onchange();
    } });
    return {
      node: el("div", { class: "widget-slider" }, el("label", { for: id }, label), input, out),
      get value() { return Number(input.value); },
      set value(v) { input.value = v; out.textContent = format(Number(input.value)); }
    };
  }

  function readout(el, label) {
    const value = el("strong");
    return { node: el("div", { class: "widget-readout" }, el("span", {}, label), value), set: (t, bad) => { value.textContent = t; value.className = bad ? "bad" : ""; } };
  }

  /* One REV NEO V1.1 lifting a 20 N·m arm through a gear reduction.
     Straight-line motor model at 12 V, with no friction. */
  function motorLab(box, { el }) {
    const NEO = { freeRpm: 5676, stallTorque: 2.6, freeAmps: 1.8, stallAmps: 105 };
    const LOAD = 20;
    const ratio = slider(el, "Gear ratio", 1, 150, 1, 5, (v) => v + ":1", update);
    const speed = readout(el, "Arm speed");
    const torque = readout(el, "Torque asked of the motor");
    const amps = readout(el, "Motor current");
    const verdict = el("p", { class: "widget-verdict", role: "status" });
    box.append(el("div", { class: "lab-grid" },
      el("div", {}, el("p", {}, "Goal: turn the arm faster than 60 RPM while keeping the motor under 40 A."), ratio.node,
        el("p", { class: "lesson-hint" }, "A simple model using REV's published NEO V1.1 numbers at 12 V. A real arm also has friction, and its load changes with its angle.")),
      el("div", {}, el("div", { class: "widget-readouts" }, speed.node, torque.node, amps.node), verdict)));
    function update() {
      const needed = LOAD / ratio.value;
      const stalled = needed >= NEO.stallTorque;
      const share = Math.min(1, needed / NEO.stallTorque);
      const rpm = stalled ? 0 : NEO.freeRpm * (1 - share) / ratio.value;
      const current = NEO.freeAmps + (NEO.stallAmps - NEO.freeAmps) * share;
      speed.set(Math.round(rpm) + " RPM", rpm <= 60);
      torque.set(needed.toFixed(2) + " N·m", stalled);
      amps.set(Math.round(current) + " A", current >= 40);
      verdict.textContent = stalled ? "Stalled. The motor can't lift the arm, and it's heating up fast."
        : current >= 40 ? "It moves, but the motor is working too hard. Add more reduction."
        : rpm <= 60 ? "Cool and strong, but too slow for a match. Use less reduction."
        : "That works: strong enough, fast enough and under 40 A.";
      verdict.className = "widget-verdict " + (!stalled && current < 40 && rpm > 60 ? "good" : "");
    }
    update();
  }

  /* An elevator told to go to 1 meter. The controller runs every 20 ms and the
     physics every 1 ms, with output limited to 12 V. */
  function simulateElevator({ kP, kI, kD, kG }) {
    // LAG stands for the time a real motor, belt and carriage take to respond.
    const PUSH = 2.5, DRAG = 15, HOLD_VOLTS = 1.5, TARGET = 1, LAG = 0.08;
    let x = 0, v = 0, volts = 0, felt = 0, sum = 0, last = TARGET;
    const points = [];
    for (let ms = 0; ms <= 3000; ms++) {
      if (ms % 20 === 0) {
        const error = TARGET - x;
        sum += error * 0.02;
        volts = Math.max(-12, Math.min(12, kP * error + kI * sum + kD * (error - last) / 0.02 + kG));
        last = error;
        points.push([ms / 1000, x]);
      }
      felt += (volts - felt) * 0.001 / LAG;
      v += (PUSH * (felt - HOLD_VOLTS) - DRAG * v) * 0.001;
      x += v * 0.001;
      if (x < 0) { x = 0; v = Math.max(0, v); }
    }
    const peak = Math.max(...points.map((p) => p[1]));
    const tail = points.filter((p) => p[0] >= 2).map((p) => p[1]);
    const swing = Math.max(...tail) - Math.min(...tail);
    let settled = null;
    for (let i = points.length - 1; i >= 0 && Math.abs(points[i][1] - TARGET) <= 0.02; i--) settled = points[i][0];
    return { points, overshoot: Math.max(0, peak - TARGET), finalError: TARGET - x, swing, settled };
  }

  function pidLab(box, { el }) {
    const plain = (v) => String(v);
    const gains = {
      kP: slider(el, "kP (now)", 0, 300, 5, 10, plain, update),
      kI: slider(el, "kI (past)", 0, 100, 5, 0, plain, update),
      kD: slider(el, "kD (trend)", 0, 10, 0.5, 0, plain, update),
      kG: slider(el, "kG (gravity, volts)", 0, 3, 0.1, 0, (v) => v.toFixed(1), update)
    };
    const over = readout(el, "Overshoot");
    const left = readout(el, "Error at the end");
    const time = readout(el, "Time to settle");
    const verdict = el("p", { class: "widget-verdict", role: "status" });
    const plot = el("div", { class: "widget-plot" });
    const preset = (text, values) => el("button", { type: "button", class: "lesson-button secondary", onclick: () => {
      for (const key of Object.keys(gains)) gains[key].value = values[key] || 0;
      update();
    } }, text);
    box.append(
      el("p", {}, "The elevator is told to go to 1 meter. Goal: settle within 2 cm of the target in under 1 second."),
      el("div", { class: "lab-grid wide-left" },
        el("div", {}, plot, el("div", { class: "widget-readouts" }, over.node, left.node, time.node)),
        el("div", {}, ...Object.values(gains).map((g) => g.node),
          el("div", { class: "lesson-actions" }, preset("Low P", { kP: 10 }), preset("Very high P", { kP: 300 }), preset("P plus gravity", { kP: 10, kG: 1.5 })), verdict)),
      el("p", { class: "lesson-hint" }, "A simplified elevator, so these numbers won't transfer to our robot. The patterns will."));
    function update() {
      const r = simulateElevator({ kP: gains.kP.value, kI: gains.kI.value, kD: gains.kD.value, kG: gains.kG.value });
      const px = (t) => 40 + t / 3 * 540;
      const py = (h) => 190 - Math.min(h, 1.6) / 1.6 * 170;
      const path = r.points.map(([t, h], i) => (i ? "L" : "M") + px(t).toFixed(1) + " " + py(h).toFixed(1)).join("");
      plot.innerHTML = '<svg viewBox="0 0 600 220" role="img" aria-label="Elevator height over three seconds">'
        + [0, 0.5, 1, 1.5].map((h) => '<line class="grid" x1="40" x2="580" y1="' + py(h) + '" y2="' + py(h) + '"/><text x="34" y="' + (py(h) + 4) + '" text-anchor="end">' + h + "</text>").join("")
        + [0, 1, 2, 3].map((t) => '<text x="' + px(t) + '" y="210" text-anchor="middle">' + t + " s</text>").join("")
        + '<line class="target" x1="40" x2="580" y1="' + py(1) + '" y2="' + py(1) + '"/><text class="target-label" x="578" y="' + (py(1) - 7) + '" text-anchor="end">target 1 m</text>'
        + '<path d="' + path + '"/></svg>';
      const wobbling = r.swing > 0.03;
      const good = r.settled !== null && r.settled < 1;
      over.set(Math.round(r.overshoot * 100) + " cm", r.overshoot > 0.05);
      left.set(wobbling ? "still moving" : Math.round(Math.abs(r.finalError) * 100) + " cm" + (r.finalError > 0.005 ? " low" : r.finalError < -0.005 ? " high" : ""), wobbling || Math.abs(r.finalError) > 0.02);
      time.set(r.settled === null ? "never" : r.settled.toFixed(2) + " s", !good);
      verdict.textContent = good ? "Goal met: fast, close and steady."
        : wobbling ? "It keeps swinging around the target. The feedback is too strong."
        : r.finalError > 0.02 ? "It stops short. Gravity is using up part of the output."
        : r.finalError < -0.02 ? "It ends up too high. Something is pushing more than gravity needs."
        : "It gets there, but slowly.";
      verdict.className = "widget-verdict " + (good ? "good" : "");
    }
    update();
  }

  /* Swerve from above. + forward is the front, + left is left, + turn is counterclockwise.
     Each wheel's motion = the robot's motion + the turning motion at that corner. */
  function swerveStates(fwd, left, turn) {
    const corners = [["Front left", 1, 1], ["Front right", 1, -1], ["Back left", -1, 1], ["Back right", -1, -1]];
    const wheels = corners.map(([name, x, y]) => {
      const vx = fwd - turn * y * Math.SQRT1_2, vy = left + turn * x * Math.SQRT1_2;
      return { name, x, y, vx, vy, speed: Math.hypot(vx, vy) };
    });
    // If any wheel is asked for more than 100%, they all slow down by the same share.
    const top = Math.max(1, ...wheels.map((w) => w.speed));
    for (const w of wheels) { w.vx /= top; w.vy /= top; w.speed /= top; }
    return { wheels, top, limited: top > 1.001 };
  }

  function swerveLab(box, { el }) {
    const W = 720, H = 440;
    const side = (v, a, b) => (v ? Math.abs(v) + "% " + (v > 0 ? a : b) : "0%");
    const s = {
      fwd: slider(el, "Forward and back", -100, 100, 10, 50, (v) => side(v, "forward", "back"), say),
      side: slider(el, "Left and right", -100, 100, 10, 0, (v) => side(v, "right", "left"), say),
      turn: slider(el, "Turn", -100, 100, 10, -30, (v) => side(v, "right", "left"), say)
    };

    const robot = { x: 250, y: 290, heading: 0 };
    let field = false, trail = [], last = 0;
    const verdict = el("p", { class: "widget-verdict", role: "status" });
    const holder = el("div");
    holder.innerHTML = '<svg class="swerve-field" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="A robot seen from above, driving on a field. Arrows show where each wheel points and how fast it goes.">'
      + '<path d="M120 0V440M240 0V440M360 0V440M480 0V440M600 0V440M0 110H720M0 220H720M0 330H720" stroke="#d2d2d2" stroke-width="2"/>'
      + '<rect x="250" y="404" width="220" height="32" fill="#f3f3f3"/><text x="360" y="427" text-anchor="middle" font-size="17" fill="#444">The driver stands here</text>'
      + '<polyline class="trail" fill="none" stroke="#980000" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>'
      + '<g class="robot"><rect x="-62" y="-62" width="124" height="124" fill="#fff" stroke="#980000" stroke-width="12"/><path d="M-22 -22L0 -44L22 -22Z" fill="#111"/>'
      + '<g class="wheel"><rect x="-8" y="-17" width="16" height="34" fill="#111"/><path fill="#e02020"/></g>'.repeat(4) + "</g></svg>";
    const svg = holder.firstChild;
    const [trailLine, body, wheels] = [svg.querySelector(".trail"), svg.querySelector(".robot"), [...svg.querySelectorAll(".wheel")]];

    const preset = (text, f, l, t) => el("button", { type: "button", onclick: () => { s.fwd.value = f; s.side.value = l; s.turn.value = t; say(); } }, text);
    const modes = [["Robot-relative", false], ["Field-relative", true]].map(([text, value]) => el("button", { type: "button", onclick: () => { field = value; say(); } }, text));
    box.append(el("p", {}, "You're looking down at the robot. Each arrow shows where a wheel points and how fast it goes."),
      el("div", { class: "lab-grid wide-left" }, holder, el("div", {}, ...Object.values(s).map((x) => x.node),
        el("div", { class: "lab-buttons" }, preset("Straight", 60, 0, 0), preset("Sideways", 0, -60, 0), preset("Spin", 0, 0, -60), preset("Drive and spin", 50, 0, -50)),
        el("div", { class: "lab-buttons modes", role: "group", "aria-label": "What forward means" }, modes), verdict)));

    // The sliders go right when you push them right. The math counts left as positive.
    function sticks() {
      let f = s.fwd.value / 100, l = -s.side.value / 100;
      if (field) {
        const [c, n] = [Math.cos(robot.heading), Math.sin(robot.heading)];
        [f, l] = [f * c + l * n, l * c - f * n];
      }
      return [f, l, -s.turn.value / 100];
    }

    function say() {
      modes[0].setAttribute("aria-pressed", String(!field));
      modes[1].setAttribute("aria-pressed", String(field));
      const [f, l, t] = [s.fwd.value, s.side.value, s.turn.value];
      verdict.textContent = !f && !l && !t ? "Not moving. Push a slider."
        : !f && !l ? "Spinning in place. The wheels point around a circle, all at the same speed."
        : !t ? "No turning, so all four wheels match."
        : field ? "Forward is always away from the driver, so the robot keeps its course while it spins."
        : "Forward is the front of the robot, so it drives in a circle.";
      draw();
    }

    function draw() {
      const { wheels: states } = swerveStates(...sticks());
      body.setAttribute("transform", "translate(" + robot.x.toFixed(1) + " " + robot.y.toFixed(1) + ") rotate(" + (-robot.heading * 180 / Math.PI).toFixed(1) + ")");
      trailLine.setAttribute("points", trail.map((p) => p.map(Math.round).join(",")).join(" "));
      states.forEach((w, i) => {
        const moving = w.speed > 0.01, n = (14 + w.speed * 46).toFixed(1);
        const angle = moving ? Math.atan2(-w.vy, w.vx) * 180 / Math.PI : 0;
        wheels[i].setAttribute("transform", "translate(" + -w.y * 40 + " " + -w.x * 36 + ") rotate(" + angle.toFixed(1) + ")");
        wheels[i].lastChild.setAttribute("d", moving ? "M-3.5 0V-" + n + "H-10L0 -" + (Number(n) + 15) + "L10 -" + n + "H3.5V0Z" : "");
      });
    }

    function drive(now) {
      if (last && !svg.isConnected) return; // the lesson was closed
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0;
      last = now;
      const [f, l, t] = sticks();
      const { top } = swerveStates(f, l, t);
      robot.heading += t / top * 1.5 * dt;
      const [c, n] = [Math.cos(robot.heading), Math.sin(robot.heading)];
      const [x, y] = [robot.x + (-n * f - c * l) / top * 150 * dt, robot.y + (-c * f + n * l) / top * 150 * dt];
      if (x < 0 || x > W || y < 0 || y > H) trail = []; // off one edge and back on the other
      [robot.x, robot.y] = [(x + W) % W, (y + H) % H];
      const end = trail[trail.length - 1];
      if (!end || Math.hypot(end[0] - robot.x, end[1] - robot.y) > 5) trail = [...trail.slice(-90), [robot.x, robot.y]];
      draw();
      requestAnimationFrame(drive);
    }

    say();
    // With reduced motion the robot stays put, and the arrows still show what each wheel does.
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) requestAnimationFrame(drive);
  }

  /* A 2-stage goBILDA Viper-Slide kit: each slide travels 244 mm, and one turn of the 60-tooth
     pulley moves 120 mm of belt. With one long belt, belt pulled in = height gained. */
  const SLIDE = { travel: 244, full: 488, perTurn: 120 };

  function slideStages(turns, cascade) {
    const belt = Math.min(turns * SLIDE.perTurn, cascade ? SLIDE.travel : SLIDE.full);
    // One belt: the lighter top stage usually goes first. Cascade: both go together.
    const top = cascade ? belt : Math.min(belt, SLIDE.travel);
    const middle = cascade ? belt : Math.max(0, belt - SLIDE.travel);
    return { belt, top, middle, height: top + middle };
  }

  function slideLab(box, { el }) {
    let cascade = false;
    const inches = (mm) => (mm / 25.4).toFixed(1) + " in";
    const turns = slider(el, "Motor turns", 0, 4.1, 0.1, 1.4, (v) => v.toFixed(1), update);
    const up = readout(el, "The claw has gone up"), used = readout(el, "Belt pulled in"), pull = readout(el, "Pull on the belt");
    const verdict = el("p", { class: "widget-verdict", role: "status" });
    const plot = el("div", { class: "widget-plot" });
    const modes = [["One long belt (this kit)", false], ["Cascade", true]].map(([text, value]) => el("button", { type: "button", onclick: () => { cascade = value; update(); } }, text));
    box.append(
      el("p", {}, "The three stages are drawn side by side, so you can see the belt. Slide it all the way up, then try the other rigging."),
      el("div", { class: "lab-grid wide-left" }, plot, el("div", {}, turns.node,
        el("div", { class: "lab-buttons modes", role: "group", "aria-label": "Rigging" }, modes),
        el("div", { class: "widget-readouts" }, up.node, used.node, pull.node), verdict)),
      el("p", { class: "lesson-hint" }, "This leaves out friction. On a real slide, the stage that moves most easily goes first."));
    function update() {
      modes.forEach((b, i) => b.setAttribute("aria-pressed", String(Boolean(i) === cascade)));
      const s = slideStages(turns.value, cascade), k = 0.5;
      const y = (mm) => 470 - mm * k; // 0 is the bottom of the slides
      const stage = (x, from, color, label) => '<rect x="' + x + '" y="' + y(from + 336) + '" width="44" height="' + 336 * k + '" fill="' + color + '"/><text x="' + (x + 22) + '" y="' + (y(from) + 18) + '" text-anchor="middle">' + label + "</text>";
      const wheel = (x, mm) => '<circle cx="' + x + '" cy="' + y(mm) + '" r="7" fill="#fff" stroke="#111" stroke-width="3"/>';
      const line = (points, extra = "") => '<path d="M' + points.map(([x, mm]) => x + " " + y(mm).toFixed(1)).join("L") + '" ' + extra + "/>";
      const clamp = (x, mm) => '<rect x="' + (x - 8) + '" y="' + (y(mm) - 8) + '" width="16" height="16" fill="#111"/>';
      const mid = s.middle, top = s.middle + s.top;
      const belts = cascade
        ? line([[226, -22], [226, 326], [286, mid + 10]]) + line([[226, 290], [372, mid + 326], [396, top + 10]], 'style="stroke:#666"') + clamp(226, 290)
        : line([[226, -22], [226, 326], [286, mid + 10], [372, mid + 326], [396, top + 10]]);
      plot.innerHTML = '<svg viewBox="0 0 600 510" role="img" aria-label="A 2-stage slide. The claw is ' + inches(s.height) + ' above its lowest point.">'
        + [0, 5, 10, 15, 20].map((i) => '<line class="grid" x1="500" x2="590" y1="' + y(336 + i * 25.4) + '" y2="' + y(336 + i * 25.4) + '"/><text x="590" y="' + (y(336 + i * 25.4) - 4) + '" text-anchor="end">+' + i + " in</text>").join("")
        + stage(150, 0, "#b9bcc0", "Base") + stage(320, mid, "#2b2b2e", "Middle") + stage(430, top, "#980000", "Top")
        + '<rect x="404" y="' + (y(top + 10) - 4) + '" width="30" height="8" fill="#980000"/><rect x="430" y="' + (y(top + 336) - 12) + '" width="78" height="12" fill="#666"/><text x="512" y="' + (y(top + 336) - 16) + '" text-anchor="end">Claw</text>'
        + '<rect x="293" y="' + (y(mid + 10) - 4) + '" width="28" height="8" fill="#2b2b2e"/><rect x="342" y="' + (y(mid + 326) - 4) + '" width="30" height="8" fill="#2b2b2e"/>'
        + belts + '<rect x="193" y="' + (y(326) - 4) + '" width="30" height="8" fill="#b9bcc0"/>' + wheel(226, 326) + wheel(372, mid + 326) + (cascade ? clamp(286, mid + 10) : wheel(286, mid + 10)) + clamp(396, top + 10)
        + '<circle cx="240" cy="' + y(-22) + '" r="18" fill="#111"/><line x1="240" y1="' + y(-22) + '" x2="' + (240 + 15 * Math.sin(turns.value * 2 * Math.PI)).toFixed(1) + '" y2="' + (y(-22) - 15 * Math.cos(turns.value * 2 * Math.PI)).toFixed(1) + '" stroke="#fff" stroke-width="4"/><text x="264" y="' + (y(-22) + 5) + '">Motor</text></svg>';
      up.set(inches(s.height)); used.set(inches(s.belt)); pull.set(cascade ? "2 × the load" : "1 × the load");
      verdict.textContent = s.height >= SLIDE.full - 0.5 ? (cascade ? "All the way up in about 2 turns. It's twice as fast, but the motor pulls twice as hard." : "All the way up in about 4.1 turns. The belt pulled in is the same as the height gained.")
        : !s.height ? "All the way down."
        : cascade ? "Both stages move together."
        : s.middle ? "The top stage is out, so now the middle stage goes up." : "The top stage goes up first. The middle one waits.";
    }
    update();
  }

  /* The same kit with three goBILDA 5203 motors. Torque is the stall torque from goBILDA, and counts
     are encoder counts for each turn of the output shaft. Straight-line motor model at 12 V. */
  const SLIDE_MOTORS = [
    { rpm: 435, kgcm: 18.7, counts: 384.5 },
    { rpm: 312, kgcm: 24.3, counts: 537.7 },
    { rpm: 223, kgcm: 38, counts: 751.8 }
  ];
  function slideLift(motor, pounds) {
    const radius = SLIDE.perTurn / 10 / (2 * Math.PI); // cm
    const most = motor.kgcm / radius * 2.2046;
    const share = pounds / most;
    const turns = SLIDE.full / SLIDE.perTurn;
    return { share, most, seconds: share < 1 ? turns / (motor.rpm * (1 - share)) * 60 : Infinity, counts: Math.round(turns * motor.counts) };
  }

  function slideMotorLab(box, { el }) {
    let motor = SLIDE_MOTORS[0];
    const load = slider(el, "Everything it has to lift", 1, 20, 1, 8, (v) => v + " lb", update);
    const time = readout(el, "Time to the top"), work = readout(el, "Share of its full strength"), counts = readout(el, "Encoder at the top");
    const verdict = el("p", { class: "widget-verdict", role: "status" });
    const picks = SLIDE_MOTORS.map((m) => el("button", { type: "button", onclick: () => { motor = m; update(); } }, m.rpm + " RPM"));
    box.append(el("div", { class: "lab-grid" },
      el("div", {}, el("p", {}, "Goal: reach the top in under 1.5 seconds, using less than a quarter of the motor's full strength."),
        el("div", { class: "lab-buttons modes three", role: "group", "aria-label": "Motor" }, picks), load.node,
        el("p", { class: "lesson-hint" }, "A simple model at 12 volts with no friction. Count the claw, the game piece and the two stages that move. A real slide will be a bit slower.")),
      el("div", {}, el("div", { class: "widget-readouts" }, time.node, work.node, counts.node), verdict)));
    function update() {
      picks.forEach((b, i) => b.setAttribute("aria-pressed", String(SLIDE_MOTORS[i] === motor)));
      const r = slideLift(motor, load.value), strong = r.share < 0.25, fast = r.seconds < 1.5;
      time.set(r.seconds === Infinity ? "never" : r.seconds.toFixed(1) + " s", !fast);
      work.set(Math.round(r.share * 100) + "%", !strong);
      counts.set(r.counts.toLocaleString("en-US"));
      verdict.textContent = strong && fast ? "That works. It's quick, and the motor stays cool."
        : !strong ? "The motor is working hard, so it will run hot and slow down when the battery is low. Pick a slower motor or lift less."
        : "Strong enough, but slow.";
      verdict.className = "widget-verdict " + (strong && fast ? "good" : "");
    }
    update();
  }

  /* An FRC elevator with 25 inches of travel in each stage. The fixed frame and the moving stage
     are 40 inches tall, so they still overlap by 15 inches at full height. */
  const LIFT = { travel: 25, tall: 40 };
  function liftStages(line, cascade) {
    // Continuous: the light carriage usually goes first. Cascade: both move together.
    const pulled = Math.min(line, cascade ? LIFT.travel : 2 * LIFT.travel);
    const carriage = Math.min(pulled, LIFT.travel);
    const stage = cascade ? pulled : pulled - carriage;
    return { stage, carriage, height: stage + carriage };
  }

  function liftDrawing(line, cascade) {
    const s = liftStages(line, cascade), k = 5.6, base = 420;
    const y = (inch) => (base - inch * k).toFixed(1);
    const column = (x, from, tall, width, color) => '<rect x="' + x + '" y="' + y(from + tall) + '" width="' + width + '" height="' + tall * k + '" fill="' + color + '"/>';
    const arm = (x, width, inch, color) => '<rect x="' + x + '" y="' + (y(inch) - 4) + '" width="' + width + '" height="8" fill="' + color + '"/>';
    const wheel = (x, inch) => '<circle cx="' + x + '" cy="' + y(inch) + '" r="8" fill="#fff" stroke="#111" stroke-width="3"/>';
    const knot = (x, inch) => '<rect x="' + (x - 8) + '" y="' + (y(inch) - 8) + '" width="16" height="16" fill="#111"/>';
    const path = (points, color) => '<path d="M' + points.map(([x, inch]) => x + " " + y(inch)).join("L") + '" style="stroke:' + color + '"/>';
    const up = s.stage, top = s.stage + s.carriage, T = LIFT.tall - 1;
    const lines = cascade
      ? path([[78, -7], [78, T], [132, up + 2]], "#e02020") + path([[92, 34], [208, up + T], [232, top + 3]], "#1a5fb4")
      : path([[78, -7], [78, T], [132, up + 2], [208, up + T], [232, top + 3]], "#e02020");
    return column(28, 0, LIFT.tall, 34, "#2b2b2e") + column(154, up, LIFT.tall, 34, "#980000") + column(256, top, 9, 44, "#8d8d8d")
      + arm(60, 18, T, "#2b2b2e") + arm(132, 24, up + 2, "#980000") + arm(186, 22, up + T, "#980000") + arm(232, 26, top + 3, "#8d8d8d") + (cascade ? arm(60, 32, 34, "#2b2b2e") : "")
      + lines + wheel(78, T) + wheel(208, up + T) + (cascade ? knot(132, up + 2) + knot(92, 34) : wheel(132, up + 2)) + knot(232, top + 3)
      + '<circle cx="92" cy="' + y(-7) + '" r="14" fill="#111"/><text x="112" y="' + (Number(y(-7)) + 5) + '">Motor</text>'
      + '<text x="45" y="' + (Number(y(0)) + 17) + '" text-anchor="middle">Frame</text>'
      + '<text x="171" y="' + (Number(y(up)) + (up < 1 ? 17 : 16)) + '" text-anchor="middle">Stage</text>'
      + '<text x="278" y="' + (Number(y(top)) + 16) + '" text-anchor="middle">Carriage</text>';
  }

  function liftLab(box, { el }) {
    const pull = slider(el, "Line wound onto the drum", 0, 50, 1, 10, (v) => v + " in", update);
    const made = [["Continuous", false], ["Cascade", true]].map(([name, cascade]) => {
      const plot = el("div", { class: "widget-plot" }), height = readout(el, name + ": carriage is up"), force = readout(el, "Pull on the drum");
      return { name, cascade, plot, height, force, node: el("div", {}, plot, el("div", { class: "widget-readouts" }, height.node, force.node)) };
    });
    const verdict = el("p", { class: "widget-verdict", role: "status" });
    let timer = 0;
    const run = el("button", { type: "button", onclick: () => {
      if (timer) return stop();
      let step = pull.value >= 50 ? -1 : 1;
      run.textContent = "Stop";
      timer = setInterval(() => {
        pull.value = pull.value + step;
        update();
        if (!box.isConnected || pull.value <= 0 || pull.value >= 50) stop();
      }, 70);
    } }, "Run the lifts");
    function stop() { clearInterval(timer); timer = 0; run.textContent = pull.value >= 50 ? "Lower the lifts" : "Run the lifts"; }
    box.append(
      el("p", {}, "Both lifts are the same size, and both drums wind the same amount of line. The parts are drawn side by side so that you can follow the line."),
      el("div", { class: "lab-pair" }, made.map((m) => m.node)),
      el("div", { class: "lab-run" }, pull.node, el("div", { class: "lab-buttons" }, run)), verdict,
      el("p", { class: "lesson-hint" }, "Squares are where a line is tied. Circles are pulleys. This leaves out friction and the weight of the stage."));
    function update() {
      for (const m of made) {
        const s = liftStages(pull.value, m.cascade);
        m.plot.innerHTML = '<svg viewBox="0 0 330 482" role="img" aria-label="' + m.name + " lift. The stage is up " + s.stage + " inches, and the carriage is up " + s.height + ' inches in total."><text x="165" y="24" text-anchor="middle" style="font-size:20px;font-weight:700;fill:#111">' + m.name + "</text>" + liftDrawing(pull.value, m.cascade) + "</svg>";
        m.height.set(s.height + " in");
        m.force.set(m.cascade ? "2 × the load" : "1 × the load");
      }
      const v = pull.value;
      verdict.textContent = !v ? "Both lifts are all the way down."
        : v < 25 ? "Cascade: the stage and the carriage move together. Continuous: the carriage goes first, and the stage waits."
        : v === 25 ? "Cascade is already at the top. Continuous is halfway."
        : v < 50 ? "Cascade is done. On the continuous lift, the carriage is at the top of the stage, so now the stage rises."
        : "Both reached 50 inches. Cascade needed half as much line, but pulled twice as hard.";
      if (!timer) stop();
    }
    update();
  }

  return { motorLab, pidLab, simulateElevator, swerveLab, swerveStates, slideLab, slideStages, slideMotorLab, slideLift, liftLab, liftStages, liftDrawing };
})();
