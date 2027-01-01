/* The top of every module page: the black bar, the title and the picture.
 * lesson-engine.js fills in the lessons below it. The words come from site-manifest.js.
 */
(function () {
  "use strict";
  const root = new URL("../../", document.currentScript.src);
  const account = window.TrainingAccount;
  const { program, moduleSlug } = document.body.dataset;
  const module = window.TRAINING_SITE_MANIFEST.modules.find((m) => m.program === program && m.slug === moduleSlug);
  const url = (path) => new URL(path, root).href;

  function el(tag, props = {}, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children.filter(Boolean));
    return node;
  }

  const logo = url("shared/assets/5041teamlogo.png");
  const header = el("header", { className: "site-bar plain" },
    el("a", { className: "site-brand", href: url("training.html") }, el("img", { src: logo, alt: "" }), " All training"),
    el("nav", { className: "site-nav", ariaLabel: "Account" },
      account.buildButton(),
      el("a", { className: "home-return", href: url("index.html") }, "Return ", el("span", {}, "to "), "home")));

  const facts = module.comingSoon ? program + " training"
    : program + " training. " + module.lessons + " lessons, " + module.minutes + " minutes, then a final check.";
  const picture = el("div", { className: "hero-picture " + (module.image ? module.imageFit || "cover" : "logo") },
    el("img", { src: module.image ? url("shared/assets/" + module.image) : logo, alt: "" }));
  if (module.imageAt) picture.firstChild.style.objectPosition = module.imageAt;

  const main = el("main", { id: "main" },
    el("section", { className: "hero module-hero" },
      el("div", { className: "hero-words" },
        el("h1", { textContent: module.title }),
        el("p", { className: "hero-lead", textContent: module.description }),
        el("p", { className: "hero-facts", textContent: facts })),
      picture),
    el("div", { className: "lesson-page" }));

  if (module.comingSoon) {
    main.lastChild.append(el("div", { className: "coming-soon" },
      el("h2", { textContent: "Coming soon" }),
      el("p", { textContent: "We're still writing this module." }),
      el("a", { className: "slab black", href: url("training.html") }, "Back to", el("strong", { textContent: "All training" }))));
  }

  document.body.prepend(el("a", { className: "skip", href: "#main", textContent: "Skip to content" }), header, main);
})();
