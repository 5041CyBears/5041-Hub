/* Search and filters for resources.html. The links are in resources-data.js. */
(function () {
  "use strict";
  const $ = (id) => document.getElementById(id);
  const form = $("filters");
  const LEVELS = ["Beginner", "Intermediate", "Advanced"];
  const PROGRAMS = { "5041": "Team", FRC: "FRC", FTC: "FTC", FLL: "LEGO League" };

  function el(tag, props = {}, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  }

  // "Beginner–Advanced" covers Intermediate too. No level means it suits everyone.
  function hasLevel(item, level) {
    if (!level || !item.level) return true;
    const ends = item.level.split("–").map((name) => LEVELS.indexOf(name));
    const at = LEVELS.indexOf(level);
    return at >= ends[0] && (ends[1] === undefined ? at === ends[0] : ends[1] < 0 || at <= ends[1]);
  }

  function matches(item, f, skipTopic) {
    const text = [item.title, item.about, item.topic, item.source, item.kind, item.note, item.url].join(" ").toLowerCase();
    return (!f.for || item.for.includes(f.for)) &&
      (skipTopic || !f.topic || item.topic === f.topic) &&
      hasLevel(item, f.level) &&
      (!f.official || /official/i.test(item.source || "")) &&
      f.q.toLowerCase().split(/\s+/).every((word) => text.includes(word));
  }

  function row(item, f) {
    const facts = [item.source, item.level, item.kind].filter(Boolean);
    if (!f.for) facts.unshift(item.for.map((p) => PROGRAMS[p]).join(" and "));
    const outside = /^https?:/.test(item.url);
    return el("li", { className: item.star ? "res-item star" : "res-item" },
      el("h3", {}, el("a", { href: item.url, textContent: item.title, ...(outside ? { target: "_blank", rel: "noopener noreferrer" } : {}) })),
      el("p", { className: "res-facts", textContent: (item.star ? ["Start here", ...facts] : facts).join(" · ") }),
      el("p", { textContent: item.about }),
      ...(item.note ? [el("p", { className: "res-note", textContent: item.note })] : []));
  }

  function draw() {
    const f = { q: $("q").value.trim(), for: form.elements.for.value, topic: $("topic").value, level: $("level").value, official: $("official").checked };

    // Only offer topics that have something in them.
    const pool = window.RESOURCES.filter((item) => matches(item, f, true));
    const options = window.RESOURCE_TOPICS
      .map((name) => [name, pool.filter((item) => item.topic === name).length])
      .filter(([name, n]) => n || name === f.topic);
    $("topic").replaceChildren(new Option(`All topics (${pool.length})`, ""), ...options.map(([name, n]) => new Option(`${name} (${n})`, name)));
    $("topic").value = f.topic;

    const found = pool.filter((item) => !f.topic || item.topic === f.topic);
    $("count").textContent = found.length === 1 ? "1 link" : `${found.length} links`;
    $("clear").hidden = !(f.q || f.for || f.topic || f.level || f.official);
    $("results").replaceChildren(...(found.length
      ? window.RESOURCE_TOPICS.filter((name) => found.some((item) => item.topic === name)).map((name) =>
        el("section", { className: "res-group" }, el("h2", { textContent: name }),
          el("ul", {}, ...found.filter((item) => item.topic === name).sort((a, b) => Boolean(b.star) - Boolean(a.star)).map((item) => row(item, f)))))
      : [el("p", { className: "res-empty", textContent: "Nothing matches. Try a shorter search or clear the filters." })]));

    // Keep the filters in the address, so a filtered list can be bookmarked or shared.
    const query = new URLSearchParams(Object.entries(f).filter(([, value]) => value).map(([key, value]) => [key, value === true ? "1" : value]));
    history.replaceState(null, "", location.pathname + (query.size ? "?" + query : ""));
  }

  const start = new URLSearchParams(location.search);
  $("topic").replaceChildren(new Option("All topics", ""), ...window.RESOURCE_TOPICS.map((name) => new Option(name, name)));
  $("q").value = start.get("q") || "";
  if (PROGRAMS[start.get("for")]) form.elements.for.value = start.get("for");
  if (window.RESOURCE_TOPICS.includes(start.get("topic"))) $("topic").value = start.get("topic");
  if (LEVELS.includes(start.get("level"))) $("level").value = start.get("level");
  $("official").checked = start.has("official");

  form.addEventListener("input", (event) => {
    if (event.target.name === "for") $("topic").value = "";
    draw();
  });
  form.addEventListener("submit", (event) => event.preventDefault());
  $("clear").addEventListener("click", () => { form.reset(); $("topic").value = ""; draw(); $("q").focus(); });
  draw();
  // On a phone the program tabs scroll sideways, so show the chosen one.
  const tab = form.querySelector("[name=for]:checked").parentNode;
  tab.parentNode.scrollLeft = tab.offsetLeft - 40;
})();
