const cfg = window.siteConfig || {};
const $ = (id) => document.getElementById(id);
$("heroName").textContent = cfg.partnerName || "Someone Special";
$("senderName").textContent = cfg.yourName || "Your favourite person";
$("introText").textContent = cfg.intro || "";
$("letterText").textContent = cfg.letter || "";
$("anniversaryLabel").textContent = cfg.anniversaryLabel || "Our special day ♡";

const grid = $("reasonGrid");
(cfg.reasons || []).forEach(([title, note], i) => {
  const card = document.createElement("button");
  card.className = "reason-card";
  card.type = "button";
  card.innerHTML = `<span class="number">NOTE ${String(i+1).padStart(2,"0")}</span><strong></strong><span class="answer"></span>`;
  card.querySelector("strong").textContent = title;
  card.querySelector(".answer").textContent = note;
  card.addEventListener("click", () => card.classList.toggle("open"));
  grid.appendChild(card);
});

const start = new Date((cfg.anniversaryDate || "2025-12-08") + "T00:00:00");
const now = new Date();
const days = Math.max(0, Math.floor((new Date(now.getFullYear(),now.getMonth(),now.getDate()) - start) / 86400000));
$("dayCounter").textContent = Number.isFinite(days) ? days.toLocaleString("en-IN") : "♡";

// Small, subtle floating hearts.
const holder = document.querySelector(".floating-hearts");
function heart(){
  const el = document.createElement("span");
  el.className = "float-heart";
  el.textContent = Math.random() > .5 ? "♡" : "♥";
  el.style.left = Math.random()*100 + "%";
  el.style.fontSize = (12 + Math.random()*13) + "px";
  const duration = 9 + Math.random()*8;
  el.style.animationDuration = duration + "s";
  holder.appendChild(el);
  setTimeout(()=>el.remove(), duration*1000);
}
setInterval(heart, 1700);
