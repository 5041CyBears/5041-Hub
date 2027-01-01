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

  return { motorLab, pidLab, simulateElevator, swerveLab, swerveStates };
})();
