/* Mentor admin page for student logins, progress and hands-on sign-offs. */
(function () {
  "use strict";

  const API = String((window.TRAINING_CONFIG || {}).API_URL || "").replace(/\/+$/, "");
  const TOKEN_KEY = "5041-training-admin-token";
  const MENTOR_KEY = "5041-training-mentor-name";
  const modules = window.TRAINING_SITE_MANIFEST.modules.filter((m) => !m.comingSoon);
  const $ = (id) => document.getElementById(id);
  let token = "";
  let data = { students: [], progress: [], completions: [], signoffs: [] };
  try { token = sessionStorage.getItem(TOKEN_KEY) || ""; } catch { /* sign in each time */ }

  // Student names are shown with textContent only, never as HTML.
  function el(tag, props = {}, ...children) {
    const node = document.createElement(tag);
    for (const [key, value] of Object.entries(props)) {
      if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
      else if (key === "class") node.className = value;
      else if (value === true) node.setAttribute(key, "");
      else if (value !== false && value != null) node.setAttribute(key, value);
    }
    node.append(...children.flat().filter((c) => c != null));
    return node;
  }
  const button = (text, onclick, extra = "") => el("button", { type: "button", class: "admin-button " + extra, onclick }, text);

  function moduleId(m) {
    const program = m.program.toLowerCase();
    return m.slug.startsWith(program + "-") ? m.slug : program + "-" + m.slug;
  }
  // The database stores UTC as "YYYY-MM-DD HH:MM:SS".
  const day = (stamp) => stamp ? new Date(stamp.replace(" ", "T") + "Z").toLocaleDateString([], { dateStyle: "medium" }) : "Never";

  async function api(method, path, body) {
    let response;
    try {
      response = await fetch(API + path, {
        method,
        headers: { "Content-Type": "application/json", ...(token ? { Authorization: "Bearer " + token } : {}) },
        body: body === undefined ? undefined : JSON.stringify(body)
      });
    } catch { throw new Error("Could not reach the training server."); }
    const result = await response.json().catch(() => ({}));
    if (!response.ok || !result.ok) {
      if (response.status === 401 && token) signOut("Your sign-in has ended. Please sign in again.");
      throw new Error(result.error || "The training server had a problem.");
    }
    return result;
  }

  // Runs an action and shows any problem at the top of the page.
  async function run(action, doneMessage = "") {
    $("status").textContent = "";
    try {
      await action();
      $("status").textContent = doneMessage;
      return true;
    } catch (error) {
      $("status").textContent = error.message;
      $("status").scrollIntoView({ block: "nearest" });
      return false;
    }
  }

  function signOut(message = "") {
    token = "";
    try { sessionStorage.removeItem(TOKEN_KEY); } catch { /* nothing stored */ }
    document.querySelectorAll("dialog[open]").forEach((d) => d.close());
    data = { students: [], progress: [], completions: [], signoffs: [] };
    $("rows").replaceChildren();
    $("app").hidden = true;
    $("signOut").hidden = true;
    $("loginForm").hidden = false;
    $("loginStatus").textContent = message;
  }

  async function load() {
    data = await api("GET", "/admin/overview");
    $("loginForm").hidden = true;
    $("app").hidden = false;
    $("signOut").hidden = false;
    draw();
  }

  /* ---------- Student table ---------- */

  const passed = (studentId, id) => data.completions.find((c) => c.studentId === studentId && c.moduleId === id);
  const started = (studentId, id) => data.progress.find((p) => p.studentId === studentId && p.moduleId === id);
  const signedFor = (studentId) => data.signoffs.filter((s) => s.studentId === studentId);

  function moduleState(student, id) {
    const done = passed(student.id, id);
    if (done) return "Passed " + done.score + "/" + done.total + " on " + day(done.completedAt);
    const p = started(student.id, id);
    return p && p.stepsTotal ? "Started, " + Math.round(p.stepsDone / p.stepsTotal * 100) + "%" : "Not started";
  }

  function visibleStudents() {
    const program = $("programFilter").value;
    const text = $("nameFilter").value.trim().toLowerCase();
    return data.students.filter((s) => (!program || s.program === program)
      && (!text || (s.name + " " + s.username).toLowerCase().includes(text)));
  }

  function draw() {
    const id = $("moduleFilter").value;
    const module = modules.find((m) => moduleId(m) === id);
    const students = visibleStudents();
    $("moduleHead").textContent = module ? module.title : "Modules passed";
    const active = students.filter((s) => s.active);
    $("summary").textContent = !data.students.length ? "No students yet. Add some below."
      : module ? active.filter((s) => passed(s.id, id)).length + " of " + active.length + " active students have passed this module."
      : active.length + " active students.";
    $("rows").replaceChildren(...students.map((s) => {
      const skills = module ? (module.signoffs || []) : null;
      const signed = signedFor(s.id).filter((x) => !module || x.moduleId === id);
      const count = data.completions.filter((c) => c.studentId === s.id).length;
      return el("tr", { class: s.active ? "" : "inactive" },
        el("td", {}, s.name, el("small", {}, s.username + (s.active ? "" : " · turned off"))),
        el("td", {}, s.program),
        el("td", { class: module && passed(s.id, id) ? "good" : "" }, module ? moduleState(s, id) : String(count)),
        el("td", {}, skills ? (skills.length ? signed.length + " of " + skills.length : "None needed") : String(signed.length)),
        el("td", {}, day(s.lastSeenAt)),
        el("td", {}, el("button", { type: "button", class: "admin-button secondary small", "aria-label": "Open " + s.name, onclick: () => openStudent(s.id) }, "Open")));
    }));
  }

  /* ---------- One student ---------- */

  function openStudent(id) {
    const s = data.students.find((x) => x.id === id);
    if (!s) return;
    const own = modules.filter((m) => m.program === s.program || passed(s.id, moduleId(m)) || started(s.id, moduleId(m)));
    let mentorName = "";
    try { mentorName = localStorage.getItem(MENTOR_KEY) || ""; } catch { /* type it each time */ }
    const mentor = el("input", { id: "mentorName", value: mentorName, maxlength: 60, autocomplete: "name" });
    const status = el("p", { role: "status" });

    async function change(action) {
      status.textContent = "Saving…";
      try {
        await action();
        await load();
        openStudent(id);
      } catch (error) { status.textContent = error.message; }
    }

    const signoffRow = (m, skill) => {
      const hit = data.signoffs.find((x) => x.studentId === s.id && x.moduleId === moduleId(m) && x.skillId === skill.id);
      return el("div", { class: "signoff" },
        el("span", {}, skill.label, hit ? el("small", { class: "good" }, " ✓ " + hit.mentorName + ", " + day(hit.signedAt)) : null),
        hit ? button("Remove", () => change(() => api("DELETE", "/admin/signoffs/" + hit.id)), "secondary small")
          : button("Sign off", () => {
            const name = mentor.value.trim();
            if (!name) { status.textContent = "Enter your name first, so the record shows who signed off."; mentor.focus(); return; }
            try { localStorage.setItem(MENTOR_KEY, name); } catch { /* not remembered */ }
            change(() => api("POST", "/admin/signoffs", { studentId: s.id, moduleId: moduleId(m), skillId: skill.id, mentorName: name }));
          }, "small"));
    };

    $("studentBody").replaceChildren(
      el("h2", { id: "studentTitle" }, s.name),
      el("p", {}, s.program + " · username " + s.username + (s.active ? "" : " · turned off")),
      el("label", { for: "mentorName" }, "Your name, for sign-offs "), mentor, status,
      ...own.map((m) => el("div", {},
        el("h3", {}, m.title + (m.program === s.program ? "" : " (" + m.program + ")")),
        el("div", { class: passed(s.id, moduleId(m)) ? "good" : "" }, moduleState(s, moduleId(m))),
        (m.signoffs || []).map((skill) => signoffRow(m, skill)))),
      el("div", { class: "danger-zone" },
        el("div", { class: "admin-actions" },
          button("Make a new access code", async () => {
            if (!confirm("Make a new code for " + s.name + "? The old code will stop working and they'll be signed out.")) return;
            try { const r = await api("POST", "/admin/students/" + s.id + "/new-code", {}); $("student").close(); showCodes([r]); }
            catch (error) { status.textContent = error.message; }
          }, "secondary"),
          button("Rename", () => {
            const name = prompt("Name to show", s.name);
            if (name && name.trim()) change(() => api("PATCH", "/admin/students/" + s.id, { name }));
          }, "secondary"),
          button("Move to " + (s.program === "FRC" ? "FTC" : "FRC"), () => change(() => api("PATCH", "/admin/students/" + s.id, { program: s.program === "FRC" ? "FTC" : "FRC" })), "secondary"),
          button(s.active ? "Turn off login" : "Turn on login", () => change(() => api("PATCH", "/admin/students/" + s.id, { active: !s.active })), "secondary"),
          button("Delete student", () => {
            if (prompt("This permanently deletes " + s.name + " and all of their training records. Type DELETE to continue.") !== "DELETE") return;
            $("student").close();
            run(async () => { await api("DELETE", "/admin/students/" + s.id); await load(); }, s.name + " was deleted.");
          }, "secondary"),
          button("Close", () => $("student").close()))));
    if (!$("student").open) $("student").showModal();
  }

  /* ---------- Codes ---------- */

  function showCodes(list) {
    $("codeCards").replaceChildren(...list.map((c) => el("div", { class: "code-card" },
      el("strong", {}, c.name), "Username: " + c.username, el("br"), "Code: ", el("code", {}, c.code))));
    $("copyCodes").textContent = "Copy";
    $("copyCodes").onclick = async () => {
      try {
        await navigator.clipboard.writeText(list.map((c) => [c.name, c.username, c.code].join("\t")).join("\n"));
        $("copyCodes").textContent = "Copied";
      } catch { $("copyCodes").textContent = "Copy failed. Print instead."; }
    };
    $("codes").showModal();
  }

  $("addForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const names = $("names").value.split("\n").map((n) => n.trim()).filter(Boolean);
    const submit = event.target.querySelector("button");
    const created = [];
    submit.disabled = true;
    await run(async () => {
      while (names.length) {
        const r = await api("POST", "/admin/students", { program: $("newProgram").value, names: names.slice(0, 15) });
        created.push(...r.created);
        names.splice(0, 15);
        $("names").value = names.join("\n");
      }
    });
    submit.disabled = false;
    // Show the codes first: they can't be fetched again.
    if (created.length) { showCodes(created); await load().catch(() => {}); }
  });

  /* ---------- CSV ---------- */

  $("exportCsv").addEventListener("click", () => {
    // A leading quote stops spreadsheets from running a name as a formula.
    const cell = (v) => '"' + String(v).replace(/^[=+\-@\t]/, "'$&").replaceAll('"', '""') + '"';
    const lines = [["Student", "Username", "Program", "Active", "Module", "Result", "Hands-on sign-offs"]];
    for (const s of visibleStudents()) {
      for (const m of modules.filter((x) => x.program === s.program || passed(s.id, moduleId(x)))) {
        const signed = signedFor(s.id).filter((x) => x.moduleId === moduleId(m)).map((x) => {
          const skill = (m.signoffs || []).find((k) => k.id === x.skillId);
          return (skill ? skill.label : x.skillId) + " (" + x.mentorName + ", " + day(x.signedAt) + ")";
        });
        lines.push([s.name, s.username, s.program, s.active ? "Yes" : "No", m.title, moduleState(s, moduleId(m)), signed.join("; ")]);
      }
    }
    const url = URL.createObjectURL(new Blob(["\ufeff" + lines.map((l) => l.map(cell).join(",")).join("\r\n")], { type: "text/csv" }));
    el("a", { href: url, download: "5041-training-records.csv" }).click();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  });

  /* ---------- Start ---------- */

  $("moduleFilter").append(el("option", { value: "" }, "All modules"),
    ...["FRC", "FTC"].map((program) => el("optgroup", { label: program },
      modules.filter((m) => m.program === program).map((m) => el("option", { value: moduleId(m) }, m.title)))));
  ["programFilter", "moduleFilter"].forEach((id) => $(id).addEventListener("change", draw));
  $("nameFilter").addEventListener("input", draw);
  $("signOut").addEventListener("click", () => signOut());
  $("printCodes").addEventListener("click", () => print());
  document.querySelector("[data-close]").addEventListener("click", () => $("codes").close());
  $("codes").addEventListener("close", () => $("codeCards").replaceChildren());

  $("loginForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    $("loginStatus").textContent = "Signing in…";
    try {
      const result = await api("POST", "/admin/login", { password: $("password").value });
      token = result.token;
      try { sessionStorage.setItem(TOKEN_KEY, token); } catch { /* this page only */ }
      $("password").value = "";
      $("loginStatus").textContent = "";
      await load();
    } catch (error) { $("loginStatus").textContent = error.message; }
  });

  if (!API) {
    $("loginStatus").textContent = "The training server isn't connected yet. Add its address in site-assets/js/training-config.js.";
    $("loginForm").querySelector("button").disabled = true;
  } else if (token) {
    load().catch((error) => { if (token) signOut(error.message); });
  }
})();
