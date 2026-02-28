// ===== SportStreak Clean Rebuild =====

const addBtn = document.getElementById("addBtn");
const sportSelect = document.getElementById("sport");
const shareBtn = document.getElementById("shareBtn");
const shareStatus = document.getElementById("shareStatus");
const dateInput = document.getElementById("date");
const minutesInput = document.getElementById("minutes");
const statAInput = document.getElementById("statA");
const statBInput = document.getElementById("statB");
const notesInput = document.getElementById("notes");

const totalSessionsEl = document.getElementById("totalSessions");
const totalMinutesEl = document.getElementById("totalMinutes");
const totalAEl = document.getElementById("totalA");
const totalBEl = document.getElementById("totalB");

const labelA = document.getElementById("labelA");
const labelB = document.getElementById("labelB");
const totalLabelA = document.getElementById("totalLabelA");
const totalLabelB = document.getElementById("totalLabelB");

const sessionList = document.getElementById("sessionList");

const STORAGE_KEY = "sportstreak_clean_v1";

// ===== Date Helpers =====
function todayISO() {
  return new Date().toISOString().split("T")[0];
}

function weekKey(dateStr) {
  const d = new Date(dateStr);
  d.setHours(0, 0, 0, 0);
  const day = d.getDay();
  const diff = (day === 0 ? -6 : 1) - day;
  d.setDate(d.getDate() + diff);
  return d.toISOString().split("T")[0];
}

// ===== Storage =====
function loadSessions() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function saveSessions(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// ===== Sport Labels =====
function updateSportLabels() {
  const sport = sportSelect.value;

  if (sport === "Wrestling") {
    labelA.textContent = "Takedowns";
    labelB.textContent = "Pins";
    totalLabelA.textContent = "Takedowns";
    totalLabelB.textContent = "Pins";
  } else {
    labelA.textContent = "Goals";
    labelB.textContent = "Assists";
    totalLabelA.textContent = "Goals";
    totalLabelB.textContent = "Assists";
  }
}

// ===== UI Update =====
function updateUI() {
  const sessions = loadSessions();
  const sport = sportSelect.value;
  const thisWeek = weekKey(todayISO());

  let totalSessions = 0;
  let totalMinutes = 0;
  let totalA = 0;
  let totalB = 0;

  sessionList.innerHTML = "";

  const sorted = [...sessions].sort((a, b) =>
    b.date.localeCompare(a.date)
  );

  sorted.forEach((s) => {
    if (s.sport === sport) {

      if (weekKey(s.date) === thisWeek) {
        totalSessions++;
        totalMinutes += s.minutes;
        totalA += s.a;
        totalB += s.b;
      }

      const div = document.createElement("div");
div.className = "session";

const isWrestling = sport === "Wrestling";
const aName = isWrestling ? "Takedowns" : "Goals";
const bName = isWrestling ? "Pins" : "Assists";

div.innerHTML = `
  <div class="sessionTop">
    <strong>${s.date}</strong>
    <span class="badge">${s.sport}</span>
  </div>

  <div class="sessionMeta">
    Minutes: <strong>${s.minutes}</strong> · ${aName}: <strong>${s.a}</strong> · ${bName}: <strong>${s.b}</strong>
  </div>

  ${s.notes ? `<div class="sessionNotes">${s.notes}</div>` : ""}
`;

sessionList.appendChild(div);
    }
  });

  totalSessionsEl.innerText = totalSessions;
  totalMinutesEl.innerText = totalMinutes;
  totalAEl.innerText = totalA;
  totalBEl.innerText = totalB;
}

// ===== Add Session =====
addBtn.addEventListener("click", () => {
  const date = dateInput.value;
  const sport = sportSelect.value;
  const minutes = Number(minutesInput.value || 0);
  const a = Number(statAInput.value || 0);
  const b = Number(statBInput.value || 0);
  const notes = notesInput.value.trim();

  if (!date) {
    alert("Select a date");
    return;
  }

  const sessions = loadSessions();
  sessions.push({ date, sport, minutes, a, b, notes });
  saveSessions(sessions);

  minutesInput.value = "";
  statAInput.value = "";
  statBInput.value = "";
  notesInput.value = "";

  updateUI();
});

// ===== Init =====
dateInput.value = todayISO();
sportSelect.value = "Soccer";

updateSportLabels();
updateUI();

sportSelect.addEventListener("change", () => {
  updateSportLabels();
  updateUI();
});
deleteLastBtn.addEventListener("click", () => {
  const sport = sportSelect.value;
  const sessions = loadSessions();

  for (let i = sessions.length - 1; i >= 0; i--) {
    if (sessions[i].sport === sport) {
      sessions.splice(i, 1);
      saveSessions(sessions);
      updateUI();
      return;
    }
  }

  alert("No sessions to delete for this sport.");
});                                     updateSportLabels();
updateUI();

sportSelect.addEventListener("change", () => {
  updateSportLabels();
  updateUI();
});

/* PASTE SHARE CODE BELOW HERE */       // ===== Share My Week =====
shareBtn.addEventListener("click", async () => {

  const sport = sportSelect.value;

  const totalSessions = Number(totalSessionsEl.innerText) || 0;
  const totalMinutes  = Number(totalMinutesEl.innerText) || 0;
  const totalA        = Number(totalAEl.innerText) || 0;
  const totalB        = Number(totalBEl.innerText) || 0;

  const isWrestling = sport === "Wrestling";
  const aName = isWrestling ? "Takedowns" : "Goals";
  const bName = isWrestling ? "Pins" : "Assists";

  const text =
    "SportStreak - " + sport + "\n" +
    "Sessions: " + totalSessions + "\n" +
    "Minutes: " + totalMinutes + "\n" +
    aName + ": " + totalA + "\n" +
    bName + ": " + totalB;

  try {
    await navigator.clipboard.writeText(text);

    shareStatus.textContent = "Copied! Paste into your group chat.";
    setTimeout(() => {
      shareStatus.textContent = "";
    }, 3000);

  } catch (err) {
    alert(text);
    shareStatus.textContent = "";
  }

});