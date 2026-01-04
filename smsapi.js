// ===============================
// UI EFFECTS (Snow / Particles)
// ===============================
const SNOW_COUNT = 16;
const symbols = ["✶", "✦", "✧", "❄", "✵"];

for (let i = 0; i < SNOW_COUNT; i++) {
  const s = document.createElement("div");
  s.className = "snowflake";
  s.style.left = Math.random() * 100 + "%";
  s.style.fontSize = 12 + Math.random() * 6 + "px";
  s.style.animationDuration = 10 + Math.random() * 10 + "s";
  s.style.opacity = Math.random();
  s.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  document.body.appendChild(s);
}

// ===============================
// TERMINAL LOGIC
// ===============================
const terminal = document.getElementById("terminal");
const startBtn = document.getElementById("start");
const numberInput = document.getElementById("target-number");

// 🔗 YAHAN BAAD MEIN APNI API LAGANA
const API = {
  url: "https://fak-sms-boomber.jokerkeep057.workers.dev/", // future backend
  key: "32563"
};

function getPackets() {
  const el = document.querySelector('input[name="i"]:checked');
  return el ? el.nextElementSibling.textContent : "LOW";
}

function write(text, cb) {
  let i = 0;
  const line = document.createElement("div");
  terminal.appendChild(line);

  const t = setInterval(() => {
    line.textContent += text[i++];
    terminal.scrollTop = terminal.scrollHeight;
    if (i >= text.length) {
      clearInterval(t);
      if (cb) cb();
    }
  }, 30);
}

startBtn.addEventListener("click", async () => {
  terminal.innerHTML = "";

  const number = numberInput.value.trim();
  const packets = getPackets();

  if (!number || number.length < 10) {
    write("$ error: invalid input");
    return;
  }

  const steps = [
    "$ initializing system",
    `$ target: ${number}`,
    `$ packets: ${packets}`,
    "$ sending request",
    "$ process finished"
  ];

  let i = 0;
  (function run() {
    if (i < steps.length) write(steps[i++], run);
  })();

  // ===============================
  // BACKEND CALL (OPTIONAL)
  // ===============================
  try {
    const res = await fetch(
      `${API.url}?key=${API.key}&number=${number}&count=${packets}`
    );
    const data = await res.json();
    console.log("API Response:", data);
  } catch (e) {
    console.log("Backend not connected yet");
  }
});