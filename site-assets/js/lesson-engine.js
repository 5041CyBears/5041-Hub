/* 5041 lesson engine: turns a content file in /lessons into a module page.
 *
 * To add or edit a module, change the content file, not this one.
 * LESSON-AUTHORING-GUIDE.md explains every block type. training-shell.js builds the top of the page.
 */
(function () {
  "use strict";

  const account = window.TrainingAccount;
  const program = document.body.dataset.program;
  const slug = document.body.dataset.moduleSlug;
  const module = window.TRAINING_SITE_MANIFEST.modules.find((m) => m.program === program && m.slug === slug);
  const moduleId = account.moduleId(module);
  const siteRoot = new URL("../../", document.currentScript.src);
  const PASS = 0.9;

  // Anything marked only: "FRC" or only: "FTC" is left out of the other program.
  const forProgram = (list) => list.filter((item) => !item.only || item.only === program);
  const pick = (value) => (value && typeof value === "object" && !Array.isArray(value) && (value.FRC || value.FTC)) ? value[program] : value;

  const content = window.TRAINING_LESSON;
  const lessons = forProgram(content.lessons).map((lesson) => ({ ...lesson, blocks: forProgram(lesson.blocks) }));
  const pool = forProgram(content.finalCheck.questions);
  const drawSize = content.finalCheck.ask;
  const CHECKS = ["question", "sort", "order"];
  const checksIn = (lesson) => lesson.blocks.filter((b) => CHECKS.includes(b.type));
  const allChecks = lessons.flatMap(checksIn);

  const storageKey = () => "5041-lesson:" + account.scope() + ":" + moduleId;
  let state = { answers: {}, ...account.read(storageKey()) };
  let page, strip, stage, count, meter, saveNote, saveTimer;
  let view = 0;

  /* ---------- Helpers ---------- */

  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key === "class") node.className = value;
      else if (key === "html") node.innerHTML = value;
      else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else if (value === true) node.setAttribute(key, "");
      else if (value !== false && value != null) node.setAttribute(key, value);
    }
    node.append(...children.flat().filter((c) => c != null));
    return node;
  }
  const button = (text, onclick, extra = "") => el("button", { type: "button", class: "lesson-button " + extra, onclick }, text);
  const asset = (path) => new URL("shared/assets/" + path, siteRoot).href;
  function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }
  const isDone = (check) => Boolean(state.answers[check.id]);
  const lessonDone = (lesson) => checksIn(lesson).every(isDone);
  const allDone = () => lessons.every(lessonDone);

  /* ---------- Saving ---------- */

  function save() {
    state.savedAt = Date.now();
    state.steps = [allChecks.filter(isDone).length + (state.passed ? 1 : 0), allChecks.length + 1];
    account.write(storageKey(), state);
    if (!account.student) return setSaveNote(account.enabled ? "Saved on this device. Sign in to save it to your account." : "Saved on this device.");
    setSaveNote("Saving…");
    clearTimeout(saveTimer);
    saveTimer = setTimeout(push, 800);
  }

  async function push(options) {
    clearTimeout(saveTimer);
    saveTimer = null;
    try {
      await account.request("PUT", "/progress/" + moduleId, { state, stepsDone: state.steps[0], stepsTotal: state.steps[1] }, options);
      setSaveNote("Saved to your account.");
    } catch (error) {
      setSaveNote("Saved on this device only. " + error.message);
    }
  }

  async function pull() {
    if (!account.student) return;
    try {
      const remote = await account.request("GET", "/progress/" + moduleId);
      const before = JSON.stringify(state.answers) + Boolean(state.passed);
      state = { answers: {}, ...account.mergeState(remote.state, state) };
      account.write(storageKey(), state);
      const changed = JSON.stringify(state.answers) + Boolean(state.passed) !== before;
      if (changed) { view = startView(); render(); }
      if (Object.keys(state.answers).length && JSON.stringify(remote.state) !== JSON.stringify(state)) save();
      else setSaveNote("Saved to your account.");
    } catch (error) {
      setSaveNote("Working from this device. " + error.message);
    }
  }

  function setSaveNote(text) { if (saveNote) saveNote.textContent = text; }

  /* ---------- Page ---------- */

  // Lessons are views 0..n-1, the final check is n.
  function startView() {
    if (state.passed) return lessons.length;
    const next = lessons.findIndex((lesson) => !lessonDone(lesson));
    return next === -1 ? lessons.length : next;
  }

  function go(index, focus = true) {
    view = index;
    history.replaceState(null, "", "#" + (lessons[index] ? lessons[index].id : "final-check"));
    render();
    if (focus) {
      stage.querySelector("h2").focus({ preventScroll: true });
      page.scrollIntoView({ block: "start" });
    }
  }

  function viewFromHash() {
    const id = decodeURIComponent(location.hash.slice(1));
    if (id === "final-check") return lessons.length;
    const index = lessons.findIndex((lesson) => lesson.id === id);
    return index === -1 ? null : index;
  }

  function navItems() {
    const items = lessons.map((lesson, i) => [lesson.title, lessonDone(lesson), i]);
    items.push(["Final check", Boolean(state.passed), lessons.length]);
    return items.map(([title, done, i]) => el("li", {},
      el("button", { type: "button", class: "lesson-step" + (done ? " done" : ""), "aria-current": i === view ? "step" : null, onclick: () => go(i) },
        el("span", { class: "lesson-step-mark", "aria-hidden": "true" }, done ? "✓" : i < lessons.length ? String(i + 1) : "★"),
        el("span", { class: "lesson-step-title" }, title),
        done ? el("span", { class: "visually-hidden" }, " (done)") : null)));
  }

  function refreshProgress() {
    const done = allChecks.filter(isDone).length;
    meter.style.width = Math.round((done / allChecks.length) * 100) + "%";
    count.textContent = done + " of " + allChecks.length + " activities done";
    strip.replaceChildren(...navItems());
    // On a phone the strip scrolls sideways, so keep the current lesson in sight.
    const current = strip.querySelector("[aria-current]").parentNode;
    strip.scrollLeft = current.offsetLeft - (strip.clientWidth - current.offsetWidth) / 2;
  }

  function render() {
    stage.replaceChildren(...(view < lessons.length ? lessonView(lessons[view]) : finalView()));
    refreshProgress();
  }

  // The red bar at the top of each lesson.
  const banner = (mark, title, about) => el("div", { class: "lesson-banner" },
    el("span", { class: "lesson-number", "aria-hidden": "true" }, mark),
    el("div", {}, el("h2", { tabindex: "-1" }, title), el("p", {}, about)));

  const slab = (color, small, title, onclick) => el("button", { type: "button", class: "slab " + color, onclick }, el("span", {}, small), el("strong", {}, title));
  const slabLink = (color, small, title, path) => el("a", { class: "slab " + color, href: new URL(path, siteRoot).href }, el("span", {}, small), el("strong", {}, title));

  // Puts a picture beside the words it goes with, instead of under them.
  function pairUp(list) {
    const words = (b) => b && (b.type === "text" || b.type === "list");
    const out = [];
    for (let i = 0; i < list.length; i++) {
      const [a, b] = [list[i], list[i + 1]];
      const small = (b) => b && b.type === "image" && !b.wide;
      const pair = words(a) && small(b) ? [a, b] : small(a) && words(b) ? [b, a] : null;
      out.push(pair ? { type: "pair", items: pair } : a);
      if (pair) i++;
    }
    return out;
  }

  function lessonView(lesson) {
    const next = el("div", { class: "lesson-next" });
    const drawNext = () => {
      const left = checksIn(lesson).filter((c) => !isDone(c)).length;
      const last = view === lessons.length - 1;
      next.replaceChildren(
        left ? el("p", {}, left === 1 ? "1 activity left in this lesson." : left + " activities left in this lesson.")
          : el("p", { class: "good" }, "✓ Lesson complete."),
        slab(left ? "gray" : "red", last ? "Next" : "Next lesson, " + lessons[view + 1].minutes + " minutes", last ? "Final check" : lessons[view + 1].title, () => go(view + 1)),
        view > 0 ? slab("black", "Back to", lessons[view - 1].title, () => go(view - 1)) : slabLink("black", "Back to", "All training", "training.html"));
    };
    const complete = (id) => { state.answers[id] = 1; save(); refreshProgress(); drawNext(); };
    drawNext();
    return [
      banner(String(view + 1), lesson.title, lesson.minutes + " minutes"),
      ...pairUp(lesson.blocks).map((block) => blocks[block.type](block, complete)),
      next
    ];
  }

  /* ---------- Reading blocks ---------- */

  const list = (items, tag = "ul") => el(tag, {}, forProgram(items.map((i) => (typeof i === "string" ? { html: i } : i))).map((i) => el("li", { html: i.html })));

  // A picture that opens larger, so posters stay readable on phones.
  function picture(path, alt) {
    return el("button", { type: "button", class: "lesson-zoom", onclick: () => enlarge(path, alt) },
      el("img", { src: asset(path), alt, loading: "lazy" }),
      el("span", { class: "lesson-zoom-label" }, "Enlarge"));
  }

  function enlarge(path, alt) {
    const dialog = el("dialog", { class: "lesson-zoom-dialog", "aria-label": alt, onclose: () => dialog.remove() },
      button("Close", () => dialog.close()),
      el("div", { class: "lesson-zoom-scroll", tabindex: "0" }, el("img", { src: asset(path), alt })));
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    document.body.append(dialog);
    dialog.showModal();
  }

  const blocks = {
    pair: (b) => el("div", { class: "lesson-pair" }, b.items.map((item) => blocks[item.type](item))),
    views: (b) => viewsBlock(b),
    text: (b) => el("div", { class: "lesson-text", html: pick(b.html) }),
    list: (b) => el("div", { class: "lesson-text" }, b.title ? el("h3", {}, b.title) : null, list(b.items, b.numbered ? "ol" : "ul")),
    cards: (b) => el("div", { class: "lesson-cards" + (b.big ? " big" : "") }, forProgram(b.items).map((c) => el("div", { class: "lesson-card" },
      c.image ? el("img", { src: asset(c.image), alt: c.alt || "", loading: "lazy" }) : null,
      el("h3", {}, c.title),
      c.items ? list(c.items) : el("p", { html: c.html })))),
    posters: (b) => el("div", { class: "lesson-posters" }, forProgram(b.items).map((p) => el("figure", { class: "lesson-figure" },
      picture(p.image, p.alt), el("figcaption", { html: p.html })))),
    image: (b) => el("figure", { class: "lesson-figure" + (b.wide ? " wide" : "") },
      picture(b.src, b.alt),
      b.caption ? el("figcaption", { html: b.caption }) : null),
    note: (b) => el("div", { class: "lesson-note" + (b.warning ? " warning" : "") }, el("strong", {}, b.title), el("div", { html: pick(b.html) })),
    code: (b) => el("pre", { class: "lesson-code", tabindex: "0" }, el("code", {}, pick(b.code))),
    links: (b) => el("div", { class: "lesson-text" }, b.title ? el("h3", {}, b.title) : null,
      el("ul", {}, forProgram(b.items).map((i) => el("li", {}, el("a", { href: i.url || (i.page ? new URL(i.page, siteRoot).href : asset(i.file)), target: "_blank", rel: "noopener" }, i.text))))),
    widget: (b) => {
      const box = tryShell(b.title);
      window.LessonWidgets[b.name](box, { el, program });
      return box;
    },
    calc: (b) => calcBlock(b),
    tryit: (b) => tryBlock(b),
    question: (b, done) => questionBlock(b, done),
    sort: (b, done) => sortBlock(b, done),
    order: (b, done) => orderBlock(b, done)
  };

  /* ---------- Things to try (not graded) ---------- */

  const tryShell = (title) => el("div", { class: "lesson-check lesson-widget" }, el("div", { class: "lab-head" }, el("p", { class: "lesson-check-tag" }, "Try it"), el("h3", {}, title)));

  // Buttons that change the picture beside them.
  function viewsBlock(block) {
    const words = el("div", { class: "views-words", role: "status" });
    const shown = el("div", { class: "views-picture" });
    const buttons = block.items.map((item) => el("button", { type: "button", class: "views-button", onclick: () => show(item) }, item.title));
    function show(item) {
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", String(block.items[i] === item)));
      words.innerHTML = item.html;
      shown.replaceChildren(picture(item.image, item.alt));
    }
    show(block.items[0]);
    return el("div", { class: "lesson-views" },
      el("div", {}, el("div", { class: "lesson-text", html: block.html }), el("div", { class: "views-buttons", role: "group", "aria-label": "Choose a view" }, buttons), words),
      shown);
  }

  // Sliders feed the values v into each output's calc(v) and into say(v).
  function calcBlock(block) {
    const box = tryShell(block.title);
    const values = {};
    const outputs = block.outputs.map((o) => ({ ...o, node: el("strong") }));
    const verdict = el("p", { class: "widget-verdict", role: "status" });
    const update = () => {
      for (const o of outputs) {
        const result = o.calc(values);
        o.node.textContent = typeof result === "number" ? result.toLocaleString([], { maximumFractionDigits: o.digits ?? 0 }) + (o.unit ? " " + o.unit : "") : result;
      }
      if (block.say) verdict.textContent = block.say(values);
    };
    const sliders = block.inputs.map((input) => {
      values[input.id] = input.value;
      const id = "calc-" + Math.random().toString(36).slice(2);
      const shown = (v) => v + (input.unit ? " " + input.unit : "");
      const out = el("output", { for: id }, shown(input.value));
      return el("div", { class: "widget-slider" }, el("label", { for: id }, input.label),
        el("input", { type: "range", id, min: input.min, max: input.max, step: input.step, value: input.value, oninput: (event) => {
          values[input.id] = Number(event.target.value);
          out.textContent = shown(values[input.id]);
          update();
        } }), out);
    });
    box.append(el("div", { class: "lab-grid" },
      el("div", {}, block.intro ? el("p", { html: block.intro }) : null, sliders),
      el("div", {}, el("div", { class: "widget-readouts" }, outputs.map((o) => el("div", { class: "widget-readout" }, el("span", {}, o.label), o.node))),
        block.say ? verdict : null, block.note ? el("p", { class: "lesson-hint", html: block.note }) : null)));
    update();
    return box;
  }

  // An editor with a live preview. The preview is sandboxed away from this page.
  function tryBlock(block) {
    const box = tryShell(block.title);
    const id = "try-" + Math.random().toString(36).slice(2);
    const editor = el("textarea", { id, class: "lesson-editor", spellcheck: "false", rows: Math.min(18, block.start.split("\n").length + 2) });
    editor.value = block.start;
    const preview = el("iframe", { class: "lesson-preview", title: "Preview", sandbox: "allow-scripts" });
    const run = () => { preview.srcdoc = editor.value; };
    box.append(el("p", { html: block.intro }), el("div", { class: "lab-grid" },
      el("div", {}, el("label", { for: id }, "Your code"), editor,
        el("div", { class: "lesson-actions" }, button("Run", run), button("Start over", () => { editor.value = block.start; run(); }, "secondary"))),
      el("div", {}, el("p", {}, "What it makes"), preview)));
    run();
    return box;
  }

  /* ---------- Activities ---------- */

  // The question goes on the left and the answers on the right.
  function checkShell(block, label, ...hints) {
    const promptId = "ask-" + block.id;
    const feedback = el("div", { class: "lesson-feedback", role: "status" });
    const body = el("div", { role: "group", "aria-labelledby": promptId });
    const actions = el("div", { class: "lesson-actions" });
    const box = el("section", { class: "lesson-check" + (isDone(block) ? " done" : "") },
      el("div", { class: "lesson-ask" }, el("p", { class: "lesson-check-tag" }, label), el("h3", { id: promptId, html: block.prompt }), hints),
      el("div", { class: "lesson-work" }, body, actions, feedback));
    const say = (good, html) => { feedback.className = "lesson-feedback " + (good ? "good" : "bad"); feedback.innerHTML = html; };
    return { box, body, actions, say };
  }

  function questionBlock(block, done) {
    // With code: true, the options are the lines of a program. They stay in order.
    const shell = checkShell(block, block.code ? "Find the bug" : "Check yourself",
      block.multi ? el("p", { class: "lesson-hint" }, "Choose all that apply.") : null,
      block.code ? el("p", { class: "lesson-hint" }, "Choose the line that has to change.") : null);
    const finished = isDone(block);
    const options = block.code ? block.options : shuffle(block.options);
    if (block.code) shell.box.classList.add("lesson-bug");
    const showFix = () => { if (block.fix) shell.box.querySelector(".lesson-work").append(el("p", { class: "lesson-bug-fix" }, "One way to fix it"), el("pre", { class: "lesson-code", tabindex: "0" }, el("code", {}, block.fix))); };
    const inputs = options.map((option, i) => el("input", {
      type: block.multi ? "checkbox" : "radio", name: block.id, value: i, checked: finished && Boolean(option.correct), disabled: finished
    }));
    shell.body.append(...options.map((option, i) => el("label", { class: "lesson-option" + (finished && option.correct ? " right" : "") }, inputs[i], el("span", { html: option.text }))));
    if (finished) { shell.say(true, block.explain); showFix(); return shell.box; }

    const check = button("Check answer", () => {
      const chosen = options.filter((_, i) => inputs[i].checked);
      if (!chosen.length) return shell.say(false, "Choose an answer first.");
      const right = options.every((option, i) => Boolean(option.correct) === inputs[i].checked);
      inputs.forEach((input, i) => {
        input.parentNode.classList.toggle("right", right && input.checked);
        input.parentNode.classList.toggle("wrong", !right && input.checked && !options[i].correct);
      });
      if (!right) {
        const wrong = chosen.filter((o) => !o.correct).map((o) => o.why).filter(Boolean);
        return shell.say(false, "<strong>Not quite.</strong> " + (wrong.join(" ") || "You have some right, but not all of them.") + " Try again.");
      }
      inputs.forEach((input) => { input.disabled = true; });
      check.remove();
      shell.box.classList.add("done");
      shell.say(true, "<strong>Right.</strong> " + block.explain);
      showFix();
      done(block.id);
    });
    shell.actions.append(check);
    return shell.box;
  }

  // Each item gets a pair of buttons, so this works by mouse, touch or keyboard.
  function sortBlock(block, done) {
    const shell = checkShell(block, "Sort it");
    const finished = isDone(block);
    const rows = shuffle(forProgram(block.items)).map((item) => {
      const name = block.id + "-" + Math.random().toString(36).slice(2);
      const inputs = block.bins.map((bin, i) => el("input", { type: "radio", name, value: i, checked: finished && item.bin === i, disabled: finished }));
      const why = el("p", { class: "lesson-row-why" });
      const node = el("fieldset", { class: "lesson-row" + (finished ? " right" : "") },
        el("legend", { html: item.text }),
        el("div", { class: "lesson-bins" }, block.bins.map((bin, i) => el("label", { class: "lesson-bin" }, inputs[i], el("span", {}, bin)))), why);
      return { item, inputs, why, node };
    });
    shell.body.append(el("div", { class: "lesson-rows" }, rows.map((r) => r.node)));
    if (finished) { shell.say(true, block.explain); return shell.box; }

    const check = button("Check answers", () => {
      const chosen = rows.map((r) => r.inputs.findIndex((i) => i.checked));
      if (chosen.includes(-1)) return shell.say(false, "Sort every item first. " + chosen.filter((c) => c === -1).length + " left.");
      let wrong = 0;
      rows.forEach((r, i) => {
        const right = chosen[i] === r.item.bin;
        if (!right) wrong += 1;
        r.node.classList.toggle("right", right);
        r.node.classList.toggle("wrong", !right);
        r.why.innerHTML = right ? "" : r.item.why;
      });
      if (wrong) return shell.say(false, "<strong>" + (wrong === 1 ? "1 item needs" : wrong + " items need") + " another look.</strong> Read the notes above, then change your answer.");
      rows.forEach((r) => r.inputs.forEach((i) => { i.disabled = true; }));
      check.remove();
      shell.box.classList.add("done");
      shell.say(true, "<strong>All sorted.</strong> " + block.explain);
      done(block.id);
    });
    shell.actions.append(check);
    return shell.box;
  }

  function orderBlock(block, done) {
    const shell = checkShell(block, "Put it in order");
    const finished = isDone(block);
    const steps = pick(block.steps);
    let current = finished ? steps.map((_, i) => i) : shuffle(steps.map((_, i) => i));
    if (!finished && current.every((n, i) => n === i)) current.reverse();
    const holder = el("ol", { class: "lesson-order" });
    function move(from, by) {
      const to = from + by;
      [current[from], current[to]] = [current[to], current[from]];
      draw();
      const buttons = holder.children[to].querySelectorAll("button");
      (buttons[by < 0 ? 0 : 1].disabled ? buttons[by < 0 ? 1 : 0] : buttons[by < 0 ? 0 : 1]).focus();
    }
    function draw(marks = false, locked = finished) {
      holder.replaceChildren(...current.map((step, i) => el("li", { class: marks || locked ? (step === i ? "right" : "wrong") : "" },
        el("span", { html: steps[step] }),
        locked ? null : el("span", { class: "lesson-order-buttons" },
          el("button", { type: "button", "aria-label": "Move up: " + steps[step], disabled: i === 0, onclick: () => move(i, -1) }, "↑"),
          el("button", { type: "button", "aria-label": "Move down: " + steps[step], disabled: i === steps.length - 1, onclick: () => move(i, 1) }, "↓")))));
    }
    draw();
    shell.body.append(holder);
    if (finished) { shell.say(true, block.explain); return shell.box; }
    const check = button("Check order", () => {
      if (!current.every((n, i) => n === i)) {
        draw(true);
        return shell.say(false, "<strong>Not yet.</strong> " + block.hint);
      }
      draw(true, true);
      check.remove();
      shell.box.classList.add("done");
      shell.say(true, "<strong>That's the order.</strong> " + block.explain);
      done(block.id);
    });
    shell.actions.append(check);
    return shell.box;
  }

  /* ---------- Final check and certificate ---------- */

  function finalView() {
    const head = [banner("★", state.passed ? "You finished this module" : "Show what you know", "Final check")];
    if (state.passed) return [...head, ...certificate(), moduleLinks()];
    if (!allDone()) {
      return [...head,
        el("p", {}, "Finish every lesson to unlock the final check. Still to do:"),
        el("ul", { class: "lesson-links" }, lessons.map((lesson, i) => lessonDone(lesson) ? null
          : el("li", {}, el("button", { type: "button", class: "lesson-link", onclick: () => go(i) }, lesson.title)))), moduleLinks()];
    }
    return [...head, ...finalForm(), moduleLinks()];
  }

  function moduleLinks() {
    const list = window.TRAINING_SITE_MANIFEST.modules.filter((m) => m.program === program && !m.comingSoon);
    const after = list.slice(list.indexOf(module) + 1).find((m) => !account.isComplete(m)) || list.find((m) => m !== module && !account.isComplete(m));
    return el("nav", { class: "lesson-next", "aria-label": "More training" },
      after ? slabLink(state.passed ? "red" : "gray", "Next module, " + after.minutes + " minutes", after.title, after.path) : null,
      slabLink("black", "Back to", "All training", "training.html"));
  }

  function newDraft() {
    // Take questions from every lesson before repeating any lesson.
    const groups = shuffle(lessons.map((l) => shuffle(pool.filter((q) => q.lesson === l.id))));
    const chosen = [];
    while (chosen.length < Math.min(drawSize, pool.length)) {
      for (const group of groups) if (group.length && chosen.length < drawSize) chosen.push(group.pop());
    }
    return {
      questions: shuffle(chosen).map((q) => ({ id: q.id, order: shuffle(q.options.map((_, i) => i)) })),
      picks: {}
    };
  }

  function draftIsValid(draft) {
    return draft && draft.questions.every((d) => {
      const q = pool.find((p) => p.id === d.id);
      return q && q.options.length === d.order.length;
    });
  }

  function finalForm() {
    if (!draftIsValid(state.draft)) state.draft = newDraft();
    const draft = state.draft;
    const total = draft.questions.length;
    const need = Math.ceil(total * PASS);
    const status = el("div", { class: "lesson-feedback", role: "status" });
    const questions = draft.questions.map((d, n) => {
      const q = pool.find((p) => p.id === d.id);
      return el("fieldset", { class: "lesson-final-question" },
        el("legend", { html: (n + 1) + ". " + q.prompt }),
        d.order.map((i) => el("label", { class: "lesson-option" },
          el("input", { type: "radio", name: "final-" + q.id, value: i, checked: draft.picks[q.id] === i, onchange: () => { draft.picks[q.id] = i; save(); } }),
          el("span", { html: q.options[i].text }))));
    });
    const submit = button("Submit answers", () => {
      const blank = draft.questions.filter((d) => draft.picks[d.id] === undefined).length;
      if (blank) {
        status.className = "lesson-feedback bad";
        status.textContent = blank === 1 ? "1 question still needs an answer." : blank + " questions still need an answer.";
        return;
      }
      grade(draft, total, need);
    });
    return [
      el("p", {}, total + " questions, drawn from a larger set. You need " + need + " to pass, and you can retake it as often as you like."),
      ...questions, el("div", { class: "lesson-actions" }, submit), status];
  }

  function grade(draft, total, need) {
    const missed = draft.questions.map((d) => pool.find((p) => p.id === d.id)).filter((q) => !q.options[draft.picks[q.id]].correct);
    const score = total - missed.length;
    delete state.draft;
    if (score >= need) {
      state.passed = { score, total, date: new Date().toISOString() };
      account.markComplete(module, score, total);
    }
    save();
    const review = missed.map((q) => {
      const lesson = lessons.findIndex((l) => l.id === q.lesson);
      return el("li", {},
        el("strong", { html: q.prompt }),
        el("p", { html: "You chose: " + q.options[draft.picks[q.id]].text }),
        el("p", { html: state.passed ? q.explain : q.options[draft.picks[q.id]].why }),
        el("button", { type: "button", class: "lesson-link", onclick: () => go(lesson) }, "Review: " + lessons[lesson].title));
    });
    stage.replaceChildren(
      banner("★", state.passed ? "You passed: " + score + " of " + total : "Not yet: " + score + " of " + total, "Final check"),
      ...(state.passed ? [] : [el("p", {}, "You need " + need + ". Look over the questions below, then try a new set.")]),
      ...(review.length ? [el("h3", {}, "Questions to review"), el("ul", { class: "lesson-review" }, review)] : []),
      ...(state.passed ? certificate() : [el("div", { class: "lesson-actions" }, button("Try a new set", () => go(lessons.length)))]),
      moduleLinks());
    refreshProgress();
    stage.querySelector("h2").focus({ preventScroll: true });
    page.scrollIntoView({ block: "start" });
  }

  function certificate() {
    const { score, total, date } = state.passed;
    const nameOnCard = el("div", { class: "lesson-cert-name" }, (account.student && account.student.name) || state.name || "Your name");
    const card = el("div", { class: "lesson-cert" }, el("div", { class: "lesson-cert-inner" },
      el("p", { class: "lesson-cert-team" }, "5041 CyBear Robotics"),
      el("p", { class: "lesson-cert-title" }, "Certificate of Completion"),
      el("p", {}, "Presented to"), nameOnCard,
      el("p", {}, "for completing"),
      el("p", { class: "lesson-cert-module" }, pick(content.certificateTitle)),
      el("p", {}, "Final check: " + score + " of " + total + " · " + new Date(date).toLocaleDateString([], { dateStyle: "long" })),
      el("p", { class: "lesson-cert-motto" }, "Everyone has a place here")));
    const status = el("p", { role: "status" });
    const nameField = account.student ? null : el("p", { class: "lesson-name" },
      el("label", { for: "certName" }, "Name on certificate"),
      el("input", { id: "certName", value: state.name || "", maxlength: 60, autocomplete: "name", oninput: (event) => {
        state.name = event.target.value.trim();
        nameOnCard.textContent = state.name || "Your name";
        save();
      } }));
    return [
      content.passNote ? blocks.note(content.passNote) : null, nameField, card,
      el("div", { class: "lesson-actions" },
        button("Download certificate (PDF)", async () => {
          if (!account.student && !state.name) { status.textContent = "Enter your name first."; document.getElementById("certName").focus(); return; }
          status.textContent = "Making your certificate…";
          try { await downloadPdf(card); status.textContent = ""; }
          catch { status.textContent = "The PDF tool could not load. Check your connection and try again."; }
        }),
        button("Review the lessons", () => go(0), "secondary")),
      status
    ].filter(Boolean);
  }

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if (document.querySelector('script[src="' + src + '"]')) return resolve();
      document.head.append(el("script", { src, onload: resolve, onerror: reject }));
    });
  }

  async function downloadPdf(card) {
    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js");
    await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js");
    const canvas = await window.html2canvas(card, { scale: 2, backgroundColor: "#ffffff", windowWidth: 1280 });
    const pdf = new window.jspdf.jsPDF({ orientation: "landscape", unit: "pt", format: "letter" });
    const [w, h] = [pdf.internal.pageSize.getWidth(), pdf.internal.pageSize.getHeight()];
    const ratio = Math.min((w - 72) / canvas.width, (h - 72) / canvas.height);
    pdf.addImage(canvas.toDataURL("image/png"), "PNG", (w - canvas.width * ratio) / 2, (h - canvas.height * ratio) / 2, canvas.width * ratio, canvas.height * ratio);
    pdf.save("5041-" + moduleId + "-certificate.pdf");
  }

  /* ---------- Start ---------- */

  function start() {
    page = document.querySelector(".lesson-page");
    stage = el("div", { class: "lesson-stage" });
    strip = el("ol", { class: "lesson-steps" });
    count = el("p", { class: "lesson-count" });
    meter = el("span");
    saveNote = el("p", { class: "lesson-save", role: "status" });
    const goals = forProgram(content.goals.map((g) => (typeof g === "string" ? { html: g } : g)));
    document.querySelector(".hero-words").append(
      el("div", { class: "lesson-progress" }, el("span", { class: "meter" }, meter), count, saveNote),
      el("details", { class: "lesson-goals" }, el("summary", {}, "What you'll be able to do"), list(goals)));
    page.append(el("nav", { class: "lesson-strip", "aria-label": "Lessons" }, strip), stage);
    const fromHash = viewFromHash();
    view = fromHash === null ? startView() : fromHash;
    render();
    if (fromHash !== null) page.scrollIntoView({ block: "start" });
    addEventListener("hashchange", () => { const v = viewFromHash(); if (v !== null && v !== view) go(v); });
    // Send unsaved work before the page goes away.
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden" && saveTimer && account.student) push({ keepalive: true });
    });
    account.onChange(() => { if (state.passed && view === lessons.length && !document.activeElement.closest(".lesson-stage")) render(); });
    pull();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
