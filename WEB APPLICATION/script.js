// ===========================
//  MOOD GARDEN — script.js
//  Full interactivity & DOM
// ===========================

// ── Mood Configuration ──────────────────────────────────────────────────────
const MOOD_CONFIG = {
  joyful:     { emoji: "🌻", label: "Joyful",     color: "#ffb347" },
  peaceful:   { emoji: "🪷", label: "Peaceful",   color: "#b5ead7" },
  grateful:   { emoji: "🌸", label: "Grateful",   color: "#ff85be" },
  excited:    { emoji: "🌺", label: "Excited",    color: "#ff6b9d" },
  romantic:   { emoji: "🌹", label: "Romantic",   color: "#e03d87" },
  melancholic:{ emoji: "💙", label: "Melancholic",color: "#9dbde6" },
  hopeful:    { emoji: "🌷", label: "Hopeful",    color: "#ffd6e7" },
  cozy:       { emoji: "🍄", label: "Cozy",       color: "#d4a574" },
};

// ── State ───────────────────────────────────────────────────────────────────
let flowers    = JSON.parse(localStorage.getItem("moodGarden_flowers") || "[]");
let activeFilter = "all";

// ── DOM References ───────────────────────────────────────────────────────────
const nameInput    = document.getElementById("name-input");
const moodSelect   = document.getElementById("mood-select");
const noteInput    = document.getElementById("note-input");
const charNum      = document.getElementById("char-num");
const plantBtn     = document.getElementById("plant-btn");
const feedback     = document.getElementById("form-feedback");
const gardenGrid   = document.getElementById("garden-grid");
const emptyMsg     = document.getElementById("empty-msg");
const totalCount   = document.getElementById("total-count");
const moodCount    = document.getElementById("mood-count");
const topMood      = document.getElementById("top-mood");
const moodChart    = document.getElementById("mood-chart");
const modalOverlay = document.getElementById("modal-overlay");
const modalClose   = document.getElementById("modal-close");
const modalBloom   = document.getElementById("modal-bloom");
const modalName    = document.getElementById("modal-name");
const modalMoodEl  = document.getElementById("modal-mood");
const modalNote    = document.getElementById("modal-note");
const modalTime    = document.getElementById("modal-time");
const ctrlBtns     = document.querySelectorAll(".ctrl-btn");
const canvas       = document.getElementById("confetti-canvas");
const ctx          = canvas.getContext("2d");

// ── Init ────────────────────────────────────────────────────────────────────
(function init() {
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  renderGarden();
  updateStats();
})();

// ── Char Counter ─────────────────────────────────────────────────────────────
noteInput.addEventListener("input", () => {
  charNum.textContent = noteInput.value.length;
});

// ── Filter Buttons ────────────────────────────────────────────────────────────
ctrlBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    ctrlBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderGarden();
  });
});

// ── Plant Button ──────────────────────────────────────────────────────────────
plantBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const mood = moodSelect.value;
  const note = noteInput.value.trim();

  // Validation
  if (!name) return showFeedback("Please enter your name 🌸", "error");
  if (!mood) return showFeedback("Pick a mood first! 🌷",     "error");

  // Create flower object
  const flower = {
    id:        Date.now(),
    name,
    mood,
    note,
    timestamp: new Date().toISOString(),
  };

  // Save
  flowers.unshift(flower);
  saveFlowers();

  // Feedback & effects
  showFeedback(`${name}'s flower is blooming! 🌸`, "success");
  launchConfetti();

  // Reset form
  nameInput.value   = "";
  moodSelect.value  = "";
  noteInput.value   = "";
  charNum.textContent = "0";

  // Update UI
  activeFilter = "all";
  ctrlBtns.forEach(b => b.classList.remove("active"));
  ctrlBtns[0].classList.add("active");
  renderGarden();
  updateStats();
});

// ── Show Feedback ─────────────────────────────────────────────────────────────
function showFeedback(msg, type) {
  feedback.textContent  = msg;
  feedback.style.color  = type === "error" ? "#e03d87" : "#27ae60";
  feedback.style.opacity = "1";
  setTimeout(() => { feedback.style.opacity = "0"; }, 2800);
}

// ── Render Garden ─────────────────────────────────────────────────────────────
function renderGarden() {
  // Clear non-empty-msg children
  [...gardenGrid.children].forEach(c => {
    if (c.id !== "empty-msg") c.remove();
  });

  const filtered = activeFilter === "all"
    ? flowers
    : flowers.filter(f => f.mood === activeFilter);

  if (filtered.length === 0) {
    emptyMsg.style.display = "block";
    return;
  }
  emptyMsg.style.display = "none";

  filtered.forEach((flower, i) => {
    const cfg  = MOOD_CONFIG[flower.mood];
    const card = document.createElement("div");
    card.className         = "flower-card";
    card.style.animationDelay = `${i * 0.06}s`;
    card.dataset.id        = flower.id;

    card.innerHTML = `
      <span class="flower-emoji">${cfg.emoji}</span>
      <div class="flower-name">${escapeHTML(flower.name)}</div>
      <div class="flower-mood">${cfg.label}</div>
      ${flower.note ? `<div class="flower-note">${escapeHTML(flower.note)}</div>` : ""}
      <span class="flower-tag">${timeAgo(flower.timestamp)}</span>
    `;

    card.addEventListener("click", () => openModal(flower));
    gardenGrid.appendChild(card);
  });
}

// ── Update Stats ──────────────────────────────────────────────────────────────
function updateStats() {
  totalCount.textContent = flowers.length;

  const moodCounts = {};
  flowers.forEach(f => {
    moodCounts[f.mood] = (moodCounts[f.mood] || 0) + 1;
  });

  const uniqueMoods  = Object.keys(moodCounts).length;
  moodCount.textContent = uniqueMoods;

  if (flowers.length === 0) {
    topMood.textContent = "—";
  } else {
    const top = Object.entries(moodCounts).sort((a, b) => b[1] - a[1])[0];
    topMood.textContent = MOOD_CONFIG[top[0]].emoji;
  }

  renderChart(moodCounts);
}

// ── Render Bar Chart ──────────────────────────────────────────────────────────
function renderChart(moodCounts) {
  moodChart.innerHTML = "";
  if (Object.keys(moodCounts).length === 0) return;

  const maxVal = Math.max(...Object.values(moodCounts));

  Object.entries(moodCounts)
    .sort((a, b) => b[1] - a[1])
    .forEach(([mood, count]) => {
      const cfg     = MOOD_CONFIG[mood];
      const pct     = Math.round((count / maxVal) * 100);
      const row     = document.createElement("div");
      row.className = "bar-row";
      row.innerHTML = `
        <span class="bar-label">${cfg.emoji} ${cfg.label}</span>
        <div class="bar-track">
          <div class="bar-fill" style="width: 0%"></div>
        </div>
        <span class="bar-count">${count}</span>
      `;
      moodChart.appendChild(row);

      // Animate bar after insert
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          row.querySelector(".bar-fill").style.width = pct + "%";
        });
      });
    });
}

// ── Modal ─────────────────────────────────────────────────────────────────────
function openModal(flower) {
  const cfg = MOOD_CONFIG[flower.mood];
  modalBloom.textContent = cfg.emoji;
  modalName.textContent  = flower.name + "'s Flower";
  modalMoodEl.textContent = cfg.label;
  modalNote.textContent  = flower.note || "No note left 🌿";
  modalTime.textContent  = new Date(flower.timestamp).toLocaleString();
  modalOverlay.classList.add("open");
}

function closeModal() {
  modalOverlay.classList.remove("open");
}

modalClose.addEventListener("click", closeModal);
modalOverlay.addEventListener("click", e => {
  if (e.target === modalOverlay) closeModal();
});

document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeModal();
});

// ── Confetti ──────────────────────────────────────────────────────────────────
const CONFETTI_COLORS = ["#ff85be","#ff5ca3","#ffd6e7","#ffadd3","#e03d87","#fff0f5","#ffb347"];
let confettiParticles = [];
let animID = null;

function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}

function launchConfetti() {
  confettiParticles = [];
  for (let i = 0; i < 90; i++) {
    confettiParticles.push({
      x:      Math.random() * canvas.width,
      y:      -20,
      r:      Math.random() * 7 + 4,
      color:  CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
      vx:     (Math.random() - 0.5) * 5,
      vy:     Math.random() * 4 + 2,
      angle:  Math.random() * 360,
      spin:   (Math.random() - 0.5) * 8,
      shape:  Math.random() > 0.5 ? "circle" : "rect",
      alpha:  1,
    });
  }
  if (animID) cancelAnimationFrame(animID);
  drawConfetti();
}

function drawConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  confettiParticles.forEach(p => {
    ctx.save();
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle   = p.color;
    ctx.translate(p.x, p.y);
    ctx.rotate((p.angle * Math.PI) / 180);
    if (p.shape === "circle") {
      ctx.beginPath();
      ctx.arc(0, 0, p.r, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillRect(-p.r, -p.r / 2, p.r * 2, p.r);
    }
    ctx.restore();

    p.x     += p.vx;
    p.y     += p.vy;
    p.angle += p.spin;
    p.vy    += 0.08;           // gravity
    p.alpha -= 0.009;          // fade out
  });

  confettiParticles = confettiParticles.filter(p => p.alpha > 0 && p.y < canvas.height + 20);

  if (confettiParticles.length > 0) {
    animID = requestAnimationFrame(drawConfetti);
  } else {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
}

// ── Helpers ───────────────────────────────────────────────────────────────────
function saveFlowers() {
  try {
    localStorage.setItem("moodGarden_flowers", JSON.stringify(flowers));
  } catch (_) {
    // Storage quota exceeded — trim oldest
    flowers = flowers.slice(0, 50);
    localStorage.setItem("moodGarden_flowers", JSON.stringify(flowers));
  }
}

function escapeHTML(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function timeAgo(isoString) {
  const diff = Date.now() - new Date(isoString).getTime();
  const mins  = Math.floor(diff / 60000);
  const hours = Math.floor(diff / 3600000);
  const days  = Math.floor(diff / 86400000);
  if (mins  <  1) return "Just now";
  if (mins  < 60) return `${mins}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}