/* "Your training" on the home page: what to do next and suggested paths. */
(function () {
  "use strict";
  const account = window.TrainingAccount;
  const modules = window.TRAINING_SITE_MANIFEST.modules;
  const PATHS = [
    ["New FRC member", ["frc-introduction", "frc-safety", "frc-inclusion"]],
    ["New FTC member", ["ftc-foundations", "ftc-safety", "ftc-inclusion"]],
    ["FRC mechanical", ["frc-general-robot-design", "frc-motors", "frc-gearing", "frc-belts-chains"]],
    ["FTC build", ["ftc-drivetrain", "ftc-motors-servos-motion", "ftc-mechanism-design", "ftc-electronics-wiring"]],
    ["FRC electrical and code", ["frc-electronics", "frc-software-tools", "frc-command-based-java", "frc-pid-control", "frc-vision-targeting"]],
    ["FTC code", ["ftc-java-foundations", "ftc-teleop-programming", "ftc-autonomous-programming", "ftc-vision-apriltags", "ftc-turret-targeting"]],
    ["FRC business and awards", ["frc-fundraising", "frc-media", "frc-submitted-awards", "frc-judging"]],
    ["FTC event ready", ["ftc-engineering-portfolio", "ftc-judging-pit-interviews", "ftc-scouting-strategy", "ftc-competition-readiness"]]
  ];
  const find = (id) => modules.find((m) => account.moduleId(m) === id);

  function el(tag, props = {}, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  }

  function draw() {
    const box = document.getElementById("home-training");
    if (!box) return;
    const link = (m) => el("a", { href: m.path, textContent: m.title });
    // The module with the most recent unfinished work.
    const remote = Object.fromEntries(((account.data || {}).progress || []).map((p) => [p.moduleId, Date.parse(p.updatedAt.replace(" ", "T") + "Z")]));
    const current = modules.filter((m) => !m.comingSoon && !account.isComplete(m)).map((m) => {
      const id = account.moduleId(m);
      const local = account.read("5041-lesson:" + account.scope() + ":" + id);
      return { m, at: Math.max((local && local.savedAt) || 0, remote[id] || 0) };
    }).filter((x) => x.at).sort((a, b) => b.at - a.at)[0];
    const next = el("p", { className: "home-training-next" });
    if (current) next.append("Continue where you left off: ", link(current.m));
    else next.append("Pick a path and start with the first module.");
    box.replaceChildren(next, el("div", { className: "home-training-paths" }, ...PATHS.map(([title, ids]) =>
      el("div", {}, el("h3", { textContent: title }), el("ul", {}, ...ids.map(find).filter(Boolean).map((m) =>
        el("li", { className: account.isComplete(m) ? "done" : "" }, link(m))))))));
  }

  draw();
  document.addEventListener("DOMContentLoaded", draw);
  account.onChange(draw);
})();
