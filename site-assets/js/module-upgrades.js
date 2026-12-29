/* Shared fixes for modules that have not moved to the new lesson format yet.
 * - Saves quiz answers, so a refresh doesn't lose them.
 * - Mixes the answer order, so a pattern can't be guessed.
 * - Shows which questions were missed.
 * - Lets drag activities work by tapping an item, then tapping where it goes.
 */
(function () {
  "use strict";

  function start() {
    const article = document.querySelector(".docs-native-article");
    const account = window.TrainingAccount;
    const module = window.TRAINING_SITE_MANIFEST.modules.find((m) =>
      m.program === document.body.dataset.program && m.slug === document.body.dataset.moduleSlug);
    if (!article || !module || module.comingSoon) return;
    setUpQuiz(article, account, "5041-quiz:" + account.scope() + ":" + account.moduleId(module));
    setUpTapToPlace(article);
  }

  function setUpQuiz(article, account, key) {
    const gradeButton = document.getElementById("gradeQuiz");
    const result = document.getElementById("quizResult");
    const nameInput = document.getElementById("participantName");
    const answers = window.MODULE_ANSWER_KEY;
    if (!gradeButton || !result || !answers) return;
    const saved = account.read(key) || { picks: {} };
    const save = () => account.write(key, saved);
    const card = (name) => article.querySelector('input[name="' + name + '"]')?.closest(".quiz-card");

    for (const name of Object.keys(answers)) {
      const labels = [...article.querySelectorAll('input[name="' + name + '"]')].map((i) => i.closest("label")).filter(Boolean);
      if (!labels.length) continue;
      const marker = document.createComment("answers");
      labels[0].before(marker);
      for (let i = labels.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [labels[i], labels[j]] = [labels[j], labels[i]];
      }
      marker.replaceWith(...labels);
      for (const label of labels) {
        const input = label.querySelector("input");
        if (saved.picks[name] === input.value) input.checked = true;
        input.addEventListener("change", () => {
          saved.picks[name] = input.value;
          card(name)?.classList.remove("missed");
          save();
        });
      }
    }

    if (nameInput) {
      nameInput.value = saved.name || (account.student ? account.student.name : "");
      nameInput.addEventListener("input", () => { saved.name = nameInput.value; save(); });
      nameInput.dispatchEvent(new Event("input"));
    }

    // Runs after the module's own grading, which uses the same button.
    const list = document.createElement("div");
    list.className = "quiz-missed-list";
    result.after(list);
    gradeButton.addEventListener("click", () => setTimeout(() => {
      list.replaceChildren();
      article.querySelectorAll(".quiz-card.missed").forEach((c) => c.classList.remove("missed"));
      if (!/\d+\s*\/\s*\d+/.test(result.textContent)) return;
      saved.passed = /passed/i.test(result.textContent);
      save();
      const missed = Object.keys(answers).filter((n) => saved.picks[n] !== answers[n]);
      if (!missed.length) return;
      const items = document.createElement("ul");
      for (const name of missed) {
        const box = card(name);
        if (!box) continue;
        box.classList.add("missed");
        const link = document.createElement("a");
        link.href = "#" + box.closest("section").id;
        link.textContent = (box.querySelector("p")?.textContent || name).replace(/\s+/g, " ").trim();
        const item = document.createElement("li");
        item.append(link);
        items.append(item);
      }
      list.append("Questions to look at again:", items);
    }));
    document.getElementById("resetQuiz")?.addEventListener("click", () => {
      saved.picks = {};
      saved.passed = false;
      save();
      list.replaceChildren();
      article.querySelectorAll(".quiz-card.missed").forEach((c) => c.classList.remove("missed"));
    });

    // Bring back a certificate that was already earned.
    if (saved.passed) setTimeout(() => gradeButton.click());
  }

  function setUpTapToPlace(article) {
    let picked = null;
    const drop = () => { picked?.classList.remove("tap-picked"); picked = null; };
    const send = (type, target, event, dataTransfer) => {
      const drag = new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer, clientX: event.clientX, clientY: event.clientY });
      target.dispatchEvent(drag);
      return drag.defaultPrevented;
    };
    article.addEventListener("click", (event) => {
      const item = event.target.closest('[draggable="true"]');
      if (!picked) {
        if (item) { picked = item; item.classList.add("tap-picked"); }
        return;
      }
      if (item === picked) return drop();
      if (event.target.closest("button, a, input")) return drop();
      const moving = picked;
      const data = new DataTransfer();
      drop();
      send("dragstart", moving, event, data);
      // Each activity accepts a drop by cancelling dragover, as in a real drag.
      const accepted = send("dragover", event.target, event, data);
      if (accepted) send("drop", event.target, event, data);
      send("dragend", moving, event, data);
      if (!accepted && item) { picked = item; item.classList.add("tap-picked"); }
    });
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
