/* Training home: what to do next, the FRC and FTC tabs, and every module from site-manifest.js. */
(function () {
  "use strict";
  const account = window.TrainingAccount;
  const modules = window.TRAINING_SITE_MANIFEST.modules;
  const TAB_KEY = "5041-training-program";
  const ABOUT = {
    FRC: "Grades 9 to 12. Shown on Kuruk and Ursula.",
    FTC: "Grades 7 to 12. Shown on our own FTC robots."
  };
  const GROUPS = [
    ["Foundations", "Start here", "Everyone does these three first."],
    ["Robot Design", "Robot design", "How the parts of a robot work, and how to choose them."],
    ["Programming", "Programming", { FRC: "From first tools to AprilTags.", FTC: "From first Java to a turret that aims itself." }],
    ["Team Operations", "Team operations", { FRC: "Judges, awards, media and money.", FTC: "Portfolios, judging and event day." }]
  ];

  function el(tag, props = {}, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter((child) => child != null));
    return node;
  }

  function firstProgram() {
    if (/^#(frc|ftc)$/i.test(location.hash)) return location.hash.slice(1).toUpperCase();
    const mine = account.student && account.student.program;
    return [account.read(TAB_KEY), mine].find((name) => ABOUT[name]) || "FRC";
  }
  let program = firstProgram();

  // Saved work on this device and, when signed in, from the student's account.
  function progress() {
    const remote = Object.fromEntries(((account.data || {}).progress || []).map((p) => [p.moduleId, p]));
    return new Map(modules.map((m) => {
      const id = account.moduleId(m);
      const local = account.read("5041-lesson:" + account.scope() + ":" + id) || {};
      const far = remote[id];
      const [done, total] = [local.steps || [0, 0], far ? [far.stepsDone, far.stepsTotal] : [0, 0]].sort((a, b) => b[0] - a[0])[0];
      return [m, {
        complete: account.isComplete(m), done, total,
        at: Math.max(local.savedAt || 0, far ? Date.parse(far.updatedAt.replace(" ", "T") + "Z") : 0)
      }];
    }));
  }

  const shortTitle = (m) => m.title.replace(/^(FRC|FTC) /, "").replace(/ in (FRC|FTC)$/, "");
  const size = (m) => m.lessons + " lessons, " + m.minutes + " min";
  const started = (p) => !p.complete && p.done > 0 && p.total > 0;
  const words = (m, p) => m.comingSoon ? "Coming soon" : p.complete ? "Done ✓" : started(p) ? p.done + " of " + p.total + " steps done" : size(m);

  function meter(p) {
    const fill = el("span");
    fill.style.width = Math.round(p.done / p.total * 100) + "%";
    return el("span", { className: "meter" }, fill);
  }

  function tile(m, p) {
    const img = el("img", { src: "shared/assets/" + m.image, alt: "", loading: "lazy", className: m.imageFit || "" });
    if (m.imageAt) img.style.objectPosition = m.imageAt;
    return el("li", {}, el("a", { className: "module-tile", href: m.path },
      el("span", { className: "module-tile-picture" }, img),
      el("strong", { textContent: shortTitle(m) }),
      el("span", { className: "module-meta", textContent: words(m, p) }),
      started(p) ? meter(p) : null));
  }

  const bar = (m, p) => el("li", {}, el("a", { className: "slab module-bar", href: m.path },
    el("strong", { textContent: shortTitle(m) }),
    el("span", { className: "module-meta", textContent: words(m, p) }),
    started(p) ? meter(p) : null));

  function keepGoing(all) {
    const open = modules.filter((m) => !m.comingSoon && !all.get(m).complete);
    const last = open.filter((m) => all.get(m).at).sort((a, b) => all.get(b).at - all.get(a).at)[0];
    const next = last || open.find((m) => m.program === program);
    if (!next) return [];
    const p = all.get(next);
    return [el("a", { className: "slab red keep-going", href: next.path },
      el("span", { textContent: last ? "Keep going" : "Start here" }),
      el("strong", { textContent: next.title }),
      started(p) ? meter(p) : null,
      el("span", { textContent: words(next, p) }))];
  }

  function draw() {
    const all = progress();
    document.getElementById("keep-going").replaceChildren(...keepGoing(all));
    document.getElementById("program-about").textContent = ABOUT[program];
    for (const tab of document.querySelectorAll(".tab")) tab.setAttribute("aria-pressed", String(tab.dataset.program === program));
    document.getElementById("modules").replaceChildren(...GROUPS.map(([category, name, about]) => {
      const list = modules.filter((m) => m.program === program && m.category === category);
      const pictures = category === "Robot Design";
      return el("section", {},
        el("div", { className: "module-group-head" }, el("h2", { textContent: name }), el("p", { textContent: about[program] || about })),
        el("ul", { className: pictures ? "module-tiles" : "module-bars" }, ...list.map((m) => (pictures ? tile : bar)(m, all.get(m)))));
    }));
  }

  for (const tab of document.querySelectorAll(".tab")) {
    tab.addEventListener("click", () => {
      program = tab.dataset.program;
      account.write(TAB_KEY, program);
      history.replaceState(null, "", "#" + program.toLowerCase());
      draw();
    });
  }
  addEventListener("hashchange", () => { if (/^#(frc|ftc)$/i.test(location.hash)) { program = firstProgram(); draw(); } });

  const login = account.buildButton();
  if (login) document.getElementById("account").prepend(login);
  draw();
  account.onChange(draw);
})();
