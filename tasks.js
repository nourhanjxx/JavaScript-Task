/*=========================================================
  SPACE LAB — STUDENT TASKS (edit this file only)
  12 missions: 3 easy, 3 medium, 3 hard, 3 “impossible”
  Follow the TODOs. Each card in index.html maps to a task here.
=========================================================*/

(() => {
    // Utility: DOM shorthands
    const $  = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  
    // ----------------------
    // DATA PROVIDED
    // ----------------------
    const PLANETS = [
      "Mercury","Venus","Earth","Mars","Jupiter",
      "Saturn","Uranus","Neptune","Pluto (dwarf)"
    ];
  
    // Build initial UI pieces that depend on data
    function initPlanetList() {
      const ul = $("#planet-list");
      if (!ul) return;
      ul.innerHTML = PLANETS.map(p => `<li>${p}</li>`).join("");
    }
  
    function initGridBoard() {
      const board = $("#grid");
      if (!board) return;
      board.innerHTML = "";
      const size = 12 * 12;
      for (let i = 0; i < size; i++) {
        const cell = document.createElement("div");
        cell.className = "gridcell";
        board.appendChild(cell);
      }
      // Mark start & goal for the pathfinder
      board.firstElementChild.classList.add("start");
      board.lastElementChild.classList.add("goal");
    }
  
    // ----------------------
    // EASY (3)
    // ----------------------
  
    // EASY 1 — Click Counter
    function setupClickCounter() {
      const btn = $("#click-btn");
      const out = $("#click-count");
  
      // TODO: When #click-btn is clicked, increase the number in #click-count by 1.
      // Hints:
      // - Read text with out.textContent
      // - Convert to number with Number() or parseInt()
      // - Update out.textContent back
      // - (HARD 3 later will ask you to persist it in localStorage)
      btn.addEventListener("click", () => {
        /* your code here */
      });
    }
  
    // EASY 2 — Theme Toggle
    function setupThemeToggle() {
      const toggle = $("#theme-toggle");
      // TODO: On click, toggle the class "theme-light" on <body>.
      toggle.addEventListener("click", () => {
        /* your code here */
      });
    }
  
    // EASY 3 — Live Char Counter
    function setupCharCounter() {
      const input = $("#note");
      const out   = $("#char-count");
      // TODO: As the user types, update #char-count with the current length.
      input.addEventListener("input", () => {
        /* your code here */
      });
    }
  
    // ----------------------
    // MEDIUM (3)
    // ----------------------
  
    // MEDIUM 1 — Email Validator
    function setupEmailValidator() {
      const email = $("#email-input");
      const btn   = $("#email-check");
      const res   = $("#email-result");
  
      // TODO: On click, validate the email:
      // - Basic check: contains "@" and a "." after it
      // - If valid: res.textContent = "Looks good ✅"
      // - If invalid: res.textContent = "Invalid email ❌"
      btn.addEventListener("click", () => {
        /* your code here */
      });
    }
  
    // MEDIUM 2 — Planet Filter
    function setupPlanetFilter() {
      const input = $("#planet-search");
      const list  = $("#planet-list");
  
      // TODO: As the user types, filter <li> items to those that include the search text (case-insensitive).
      input.addEventListener("input", () => {
        /* your code here */
      });
    }
  
    // MEDIUM 3 — Help Modal
    function setupModal() {
      const dialog = $("#help-modal");
      const open   = $("#open-modal");
      const close  = $("#close-modal");
  
      // TODO:
      // - open.addEventListener('click', ...) → dialog.showModal()
      // - close.addEventListener('click', ...) → dialog.close()
      // - If user clicks on the backdrop (event.target === dialog), close it
      // - Listen for Escape key to close
      open.addEventListener("click", () => { /* your code here */ });
      close.addEventListener("click", () => { /* your code here */ });
      dialog.addEventListener("click", (e) => {
        /* your code here */
      });
      document.addEventListener("keydown", (e) => {
        /* your code here */
      });
    }
  
    // ----------------------
    // HARD (3)
    // ----------------------
  
    // HARD 1 — Stopwatch (tenth-seconds)
    function setupStopwatch() {
      const display = $("#timer-display");
      const start   = $("#start-timer");
      const pause   = $("#pause-timer");
      const reset   = $("#reset-timer");
  
      // TODO:
      // - Use setInterval to tick every 100ms when running.
      // - Keep an elapsed counter in tenths.
      // - Format as MM:SS.t (e.g., 02:07.3)
      // - Start/Pause/Reset buttons should work accordingly.
      let handle = null;
      let tenths = 0;
  
      function render() {
        const totalSec = Math.floor(tenths / 10);
        const mm = String(Math.floor(totalSec / 60)).padStart(2, "0");
        const ss = String(totalSec % 60).padStart(2, "0");
        const t  = String(tenths % 10);
        display.textContent = `${mm}:${ss}.${t}`;
      }
  
      start.addEventListener("click", () => { /* your code here */ });
      pause.addEventListener("click", () => { /* your code here */ });
      reset.addEventListener("click", () => { /* your code here */ });
    }
  
    // HARD 2 — Drag & Drop Kanban
    function setupKanban() {
      const cols = [$("#col-backlog"), $("#col-done")];
  
      // TODO:
      // - Make .cardlet draggable between columns using dragstart/dragover/drop.
      // - In dragstart, store dragged element (e.dataTransfer.setData or a global ref).
      // - Prevent default in dragover so dropping is allowed.
      // - On drop, append the dragged element to the target column.
      let dragged = null;
  
      $$(".cardlet").forEach(card => {
        card.addEventListener("dragstart", (e) => {
          /* your code here */
        });
      });
  
      cols.forEach(col => {
        col.addEventListener("dragover", (e) => {
          /* your code here */
        });
        col.addEventListener("drop", (e) => {
          /* your code here */
        });
      });
    }
  
    // HARD 3 — Persist Settings
    function setupPersistence() {
      // TODO:
      // - On load, read theme + click count from localStorage and apply them.
      // - On changes (theme toggled or counter incremented), save to localStorage.
      // Hints:
      //   localStorage.setItem("theme","light" or "dark")
      //   localStorage.setItem("clickCount","42")
      //   localStorage.getItem("theme")
      //   localStorage.getItem("clickCount")
      // Implement after you finish EASY 1 and EASY 2.
    }
  
    // ----------------------
    // IMPOSSIBLE (3)
    // ----------------------
  
    // IMPOSSIBLE 1 — Tiny Template Engine
    function setupTemplateEngine() {
      const tmpl = $("#tmpl");
      const data = $("#data");
      const btn  = $("#render-btn");
      const out  = $("#render-out");
  
      // TODO:
      // - Implement function render(template, obj) that replaces {{key}} with obj[key]
      // - Use a RegExp like /\{\{\s*(\w+)\s*\}\}/g
      // - Parse the JSON in #data safely (try/catch + JSON.parse)
      function render(template, obj) {
        /* your code here */
      }
  
      btn.addEventListener("click", () => {
        /* your code here */
      });
    }
  
    // IMPOSSIBLE 2 — Emoji Reaction Particles
    function setupParticles() {
      const canvas = $("#confetti");
      const ctx = canvas.getContext("2d");
      const button = $("#react-btn");
  
      // TODO:
      // - On click, spawn N particles with random position/velocity/emoji (✨ 🚀 💫 🌟).
      // - Animate with requestAnimationFrame for ~1–2 seconds.
      // - Fade out particles over time; clear canvas each frame.
      const EMOJIS = ["✨","🚀","💫","🌟"];
      let particles = [];
      let running = false;
  
      function loop(ts) {
        /* your code here */
      }
  
      button.addEventListener("click", () => {
        /* your code here */
      });
    }
  
    // IMPOSSIBLE 3 — Pathfinder (BFS is OK!)
    function setupPathfinder() {
      const board = $("#grid");
      const clear = $("#grid-clear");
      const run   = $("#grid-run");
  
      // TODO:
      // - Clicking cells toggles .wall (but never toggle start/goal).
      // - On Run: perform BFS from first cell to last cell on the 12x12 grid.
      // - Visualize visited cells by temporarily changing their background (setTimeout/async).
      // - If path found, highlight it (e.g., pulse or set a different class).
      // Hints:
      //   - Convert NodeList -> 2D (12x12) array; neighbors: up/down/left/right
      //   - Use a queue; keep "parent" map to reconstruct path at the end
      //   - Skip walls
      const W = 12, H = 12;
  
      board.addEventListener("click", (e) => {
        /* your code here */
      });
  
      clear.addEventListener("click", () => {
        /* your code here */
      });
  
      run.addEventListener("click", async () => {
        /* your code here */
      });
    }
  
    // ----------------------
    // (Optional) Smoke checks
    // ----------------------
    function setupSmoke() {
      $("#run-smoke").addEventListener("click", () => {
        const ok = [
          !!$("#click-btn"), !!$("#click-count"),
          !!$("#theme-toggle"),
          !!$("#note"), !!($("#char-count")),
          !!$("#email-input"), !!$("#email-check"), !!$("#email-result"),
          !!$("#planet-search"), !!$("#planet-list"),
          !!$("#open-modal"), !!$("#help-modal"), !!$("#close-modal"),
          !!$("#timer-display"), !!$("#start-timer"), !!$("#pause-timer"), !!$("#reset-timer"),
          !!$("#col-backlog"), !!$("#col-done"),
          !!$("#tmpl"), !!$("#data"), !!$("#render-btn"), !!$("#render-out"),
          !!$("#react-btn"), !!$("#confetti"),
          !!$("#grid"), !!$("#grid-clear"), !!($("#grid-run")),
        ].every(Boolean);
  
        $("#smoke-result").textContent = ok
          ? "Smoke OK: all required elements present."
          : "Smoke FAIL: some elements are missing.";
      });
    }
  
    // ----------------------
    // INIT (don’t edit below if you don’t need to)
    // ----------------------
    function init() {
      initPlanetList();
      initGridBoard();
  
      // easy
      setupClickCounter();
      setupThemeToggle();
      setupCharCounter();
  
      // medium
      setupEmailValidator();
      setupPlanetFilter();
      setupModal();
  
      // hard
      setupStopwatch();
      setupKanban();
      setupPersistence();
  
      // impossible
      setupTemplateEngine();
      setupParticles();
      setupPathfinder();
  
      // utility
      setupSmoke();
    }
  
    document.addEventListener("DOMContentLoaded", init);
  })();
  