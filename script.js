// ── AXON · Terminal-Interaktionen ────────────────────────────

// Terminal-Demo: Agenten-Logs mit Tipp-Animation
const AGENTS = [
  [
    ["$ axon run support-bot", "cmd"],
    ["▸ support-bot gestartet ........ OK", "ok"],
    ["→ Neue Anfrage #4821: \"Wo ist meine Bestellung?\"", ""],
    ["✓ Bestellstatus aus Shop-API geladen (118ms)", "ok"],
    ["✓ Antwort generiert & versendet", "ok"],
    ["→ Neue Anfrage #4822: \"Rechnung ändern\"", ""],
    ["✓ An Buchhaltung übergeben, Kunde informiert", "ok"],
    ["  heute: 142 Anfragen · 71% automatisch gelöst · ø 4s", "dim"],
  ],
  [
    ["$ axon run lead-engine", "cmd"],
    ["▸ lead-engine gestartet ........ OK", "ok"],
    ["→ 38 neue Leads aus 3 Quellen gefunden", ""],
    ["✓ Firmendaten angereichert (Branche, Größe, Tech-Stack)", "ok"],
    ["✓ 12 Leads als \"hot\" qualifiziert → CRM aktualisiert", "ok"],
    ["✓ Personalisierte Erstansprache erstellt (12/12)", "ok"],
    ["  diese Woche: 3 Termine gebucht · Antwortrate 19%", "dim"],
  ],
  [
    ["$ axon run invoice-ai", "cmd"],
    ["▸ invoice-ai gestartet ......... OK", "ok"],
    ["→ 17 neue Rechnungen im Posteingang erkannt", ""],
    ["✓ Beträge, Positionen & USt. extrahiert (17/17)", "ok"],
    ["✓ Mit Bestellungen abgeglichen — 1 Abweichung markiert", "ok"],
    ["✓ Export an Buchhaltung übertragen", "ok"],
    ["  Zeitersparnis diesen Monat: 26 Stunden", "dim"],
  ],
];

const COLORS = { cmd: "#f6c554", ok: "#50fa7b", dim: "#5d6b81", "": "#c9d4e3" };

const output = document.getElementById("term-output");
const tabs = document.querySelectorAll(".term-tab");
let currentAgent = 0;
let lineTimer = null;
let cycleTimer = null;

function renderAgent(idx) {
  clearTimeout(lineTimer);
  output.innerHTML = "";
  const lines = AGENTS[idx];
  let i = 0;

  function nextLine() {
    if (i >= lines.length) {
      const cur = document.createElement("span");
      cur.className = "cursor";
      cur.textContent = "▊";
      output.appendChild(cur);
      return;
    }
    const [text, kind] = lines[i];
    const el = document.createElement("span");
    el.style.color = COLORS[kind];
    el.textContent = text + "\n";
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s";
    output.appendChild(el);
    requestAnimationFrame(() => (el.style.opacity = "1"));
    i++;
    lineTimer = setTimeout(nextLine, i === 1 ? 500 : 420);
  }
  nextLine();
}

function activateTab(idx, resetCycle) {
  currentAgent = idx;
  tabs.forEach((t, i) => t.classList.toggle("active", i === idx));
  renderAgent(idx);
  if (resetCycle) {
    clearInterval(cycleTimer);
    startCycle();
  }
}

function startCycle() {
  cycleTimer = setInterval(() => {
    activateTab((currentAgent + 1) % AGENTS.length, false);
  }, 7000);
}

if (output) {
  tabs.forEach((tab, i) => tab.addEventListener("click", () => activateTab(i, true)));
  activateTab(0, false);
  startCycle();
}

// Zähler-Animation in der Stats-Sektion
function animateCount(el) {
  const target = parseInt(el.dataset.count, 10);
  const duration = 1200;
  const start = performance.now();
  function tick(now) {
    const p = Math.min((now - start) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.round(target * eased).toLocaleString("de-DE");
    if (p < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

// Reveal-on-Scroll
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("visible");
      entry.target.querySelectorAll("[data-count]").forEach(animateCount);
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Mobile: CTA-Button reicht, Toggle blendet Links ein
const toggle = document.querySelector(".nav-toggle");
if (toggle) {
  toggle.addEventListener("click", () => {
    const links = document.querySelector(".nav-links");
    links.style.display = links.style.display === "flex" ? "" : "flex";
  });
}
