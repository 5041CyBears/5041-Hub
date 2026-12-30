/* Student sign-in and saved completions, shared by every training page.
 *
 * Progress is always saved on this device first. When a student is signed in
 * it is also sent to the training server, so it follows them to any computer.
 */
(function () {
  "use strict";

  const API = String((window.TRAINING_CONFIG || {}).API_URL || "").replace(/\/+$/, "");
  const SESSION_KEY = "5041-training-session";
  const modules = (window.TRAINING_SITE_MANIFEST || {}).modules || [];
  const listeners = [];
  let session = readSession();
  let account = null; // last /me response

  /* ---------- Browser storage that never throws ---------- */

  function read(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }
  function write(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* storage is off or full */ }
  }
  function readSession() {
    for (const name of ["sessionStorage", "localStorage"]) {
      try {
        const value = JSON.parse(window[name].getItem(SESSION_KEY));
        if (value && value.token) return value;
      } catch { /* try the next one */ }
    }
    return null;
  }
  function clearSession() {
    session = null;
    account = null;
    for (const name of ["sessionStorage", "localStorage"]) {
      try { window[name].removeItem(SESSION_KEY); } catch { /* nothing to clear */ }
    }
  }

  const scope = () => (session ? "student-" + session.student.id : "guest");
  const notify = () => listeners.forEach((fn) => fn());

  /* ---------- Server ---------- */

  async function request(method, path, body, options = {}) {
    if (!API) throw new Error("Student sign-in is not set up.");
    const token = session && session.token;
    const headers = { "Content-Type": "application/json" };
    if (token) headers.Authorization = "Bearer " + token;
    let response;
    try {
      response = await fetch(API + path, {
        method, headers, body: body === undefined ? undefined : JSON.stringify(body), ...options
      });
    } catch {
      throw new Error("Could not reach the training server. Check your connection.");
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok || !data.ok) {
      if (response.status === 401 && token && session && session.token === token) {
        clearSession();
        notify();
      }
      throw new Error(data.error || "The training server had a problem.");
    }
    return data;
  }

  async function refresh() {
    if (!API || !session) return;
    const owner = scope();
    const pending = read("5041-training-pending:" + owner) || {};
    for (const [id, result] of Object.entries(pending)) {
      try {
        await request("POST", "/complete/" + id, result);
        delete pending[id];
        write("5041-training-pending:" + owner, pending);
      } catch { break; }
    }
    try {
      const data = await request("GET", "/me");
      if (scope() !== owner) return;
      account = data;
      for (const done of data.completions) {
        const module = modules.find((m) => moduleId(m) === done.moduleId);
        if (module) write(completeKey(module), 1);
      }
      notify();
    } catch { /* keep using what is saved on this device */ }
  }

  /* ---------- Module completion ---------- */

  function moduleId(module) {
    const program = module.program.toLowerCase();
    return module.slug.startsWith(program + "-") ? module.slug : program + "-" + module.slug;
  }
  function completeKey(module) {
    // Guests keep the key the site has always used, so old checkmarks remain.
    return "5041-training-complete:" + (session ? scope() + ":" : "") + module.path;
  }
  function isComplete(module) { return Boolean(read(completeKey(module))); }

  function markComplete(module, score, total) {
    write(completeKey(module), 1);
    notify();
    if (!session || !score || !total) return;
    const key = "5041-training-pending:" + scope();
    write(key, { ...read(key), [moduleId(module)]: { score, total } });
    refresh();
  }

  /* ---------- Sign-in window ---------- */

  function el(tag, props = {}, ...children) {
    const node = Object.assign(document.createElement(tag), props);
    node.append(...children);
    return node;
  }

  function guestWork() {
    return modules.filter((m) => read("5041-lesson:guest:" + moduleId(m)));
  }

  function openDialog() {
    const dialog = el("dialog", { className: "account-dialog" });
    dialog.setAttribute("aria-labelledby", "accountTitle");
    dialog.addEventListener("close", () => dialog.remove());
    const close = el("button", { type: "button", className: "lesson-button secondary", textContent: "Close", onclick: () => dialog.close() });

    if (session) {
      dialog.append(
        el("h2", { id: "accountTitle", textContent: session.student.name }),
        el("p", { textContent: "Signed in as " + session.student.username + ". Your progress is saved to your 5041 training account." }),
        el("div", { className: "lesson-actions" },
          el("button", { type: "button", className: "lesson-button", textContent: "Sign out", onclick: () => { clearSession(); location.reload(); } }),
          close)
      );
    } else {
      const username = el("input", { id: "accountUser", autocomplete: "username", autocapitalize: "none", spellcheck: false, required: true });
      const code = el("input", { id: "accountCode", autocomplete: "current-password", autocapitalize: "characters", spellcheck: false, required: true, placeholder: "XXXX-XXXX" });
      const keep = el("input", { type: "checkbox", id: "accountKeep" });
      const move = el("input", { type: "checkbox", id: "accountMove", checked: true });
      const status = el("p", { className: "account-status" });
      status.setAttribute("role", "status");
      const submit = el("button", { type: "submit", className: "lesson-button", textContent: "Sign in" });
      const found = guestWork();
      const form = el("form", {},
        el("h2", { id: "accountTitle", textContent: "Student sign-in" }),
        el("p", { textContent: "Use the username and access code from your mentor." }),
        el("label", { htmlFor: "accountUser", textContent: "Username" }), username,
        el("label", { htmlFor: "accountCode", textContent: "Access code" }), code,
        el("label", { className: "account-check" }, keep, " Keep me signed in on this device (not on shared computers)"),
        ...(found.length ? [el("label", { className: "account-check" }, move, " Add the lesson progress already on this device to my account")] : []),
        status,
        el("div", { className: "lesson-actions" }, submit, close)
      );
      form.addEventListener("submit", async (event) => {
        event.preventDefault();
        submit.disabled = true;
        status.textContent = "Signing in…";
        try {
          const data = await request("POST", "/login", { username: username.value, code: code.value });
          session = { token: data.token, student: data.student };
          try {
            window[keep.checked ? "localStorage" : "sessionStorage"].setItem(SESSION_KEY, JSON.stringify(session));
          } catch { /* stays signed in for this page only */ }
          if (found.length && move.checked) {
            status.textContent = "Moving your progress…";
            await moveGuestWork(found);
          }
          location.reload();
        } catch (error) {
          status.textContent = error.message;
          submit.disabled = false;
        }
      });
      dialog.append(form);
    }
    document.body.append(dialog);
    dialog.showModal();
  }

  async function moveGuestWork(found) {
    for (const module of found) {
      const id = moduleId(module);
      const key = "5041-lesson:guest:" + id;
      const guest = read(key);
      const { state } = await request("GET", "/progress/" + id);
      const merged = mergeState(state, guest);
      const steps = merged.steps || [0, 0];
      await request("PUT", "/progress/" + id, { state: merged, stepsDone: steps[0], stepsTotal: steps[1] });
      if (merged.passed) await request("POST", "/complete/" + id, { score: merged.passed.score, total: merged.passed.total });
      write("5041-lesson:" + scope() + ":" + id, merged);
      try {
        localStorage.removeItem(key);
        localStorage.removeItem("5041-training-complete:" + module.path);
      } catch { /* leave the device copy */ }
    }
  }

  // Joins two saved copies of a module without losing finished work from either.
  function mergeState(a, b) {
    if (!a || !b) return a || b || {};
    const [older, newer] = (a.savedAt || 0) <= (b.savedAt || 0) ? [a, b] : [b, a];
    const steps = [older.steps, newer.steps].filter(Boolean).sort((x, y) => y[0] - x[0])[0];
    return {
      ...older, ...newer,
      answers: { ...older.answers, ...newer.answers },
      passed: older.passed || newer.passed,
      ...(steps ? { steps } : {})
    };
  }

  function buildButton() {
    if (!API) return null;
    return el("button", {
      type: "button", className: "account-button", onclick: openDialog,
      textContent: session ? session.student.name : "Student login"
    });
  }

  window.TrainingAccount = {
    enabled: Boolean(API), buildButton, openDialog, request, refresh, mergeState,
    moduleId, isComplete, markComplete, scope, read, write,
    get student() { return session && session.student; },
    get data() { return account; },
    onChange(fn) { listeners.push(fn); }
  };

  refresh();
  addEventListener("online", refresh);
})();
