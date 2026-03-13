let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let running = false;

const competitors = [];

const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const resetBtn = document.getElementById("resetBtn");
const registerBtn = document.getElementById("registerBtn");
const competitorNameInput = document.getElementById("competitorName");
const resultsBody = document.getElementById("resultsBody");
const message = document.getElementById("message");

function formatTime(ms) {
  const hours = Math.floor(ms / 3600000);
  const minutes = Math.floor((ms % 3600000) / 60000);
  const seconds = Math.floor((ms % 60000) / 1000);
  const milliseconds = ms % 1000;

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}.${String(milliseconds).padStart(3, "0")}`;
}

function updateDisplay() {
  const currentTime = Date.now() - startTime + elapsedTime;
  display.textContent = formatTime(currentTime);
}

function startTimer() {
  if (running) {
    showMessage("El cronómetro ya está en ejecución.");
    return;
  }

  startTime = Date.now();
  timerInterval = setInterval(updateDisplay, 10);
  running = true;
  showMessage("Cronómetro iniciado.");
}

function stopTimer() {
  if (!running) {
    showMessage("El cronómetro no está en ejecución.");
    return;
  }

  clearInterval(timerInterval);
  elapsedTime += Date.now() - startTime;
  running = false;
  showMessage("Cronómetro detenido.");
}

function resetTimer() {
  clearInterval(timerInterval);
  startTime = 0;
  elapsedTime = 0;
  running = false;
  competitors.length = 0;
  display.textContent = "00:00:00.000";
  renderResults();
  showMessage("Carrera reiniciada.");
}

function getCurrentElapsedTime() {
  if (running) {
    return Date.now() - startTime + elapsedTime;
  }
  return elapsedTime;
}

function registerCompetitor() {
  const name = competitorNameInput.value.trim();

  if (!running) {
    showMessage("Debes iniciar el cronómetro antes de registrar competidores.");
    return;
  }

  if (!name) {
    showMessage("Ingresa el nombre del competidor.");
    return;
  }

  const currentTime = getCurrentElapsedTime();

  competitors.push({
    position: competitors.length + 1,
    name: name,
    time: currentTime,
    diff: 0
  });

  calculateDifferences();
  renderResults();

  competitorNameInput.value = "";
  competitorNameInput.focus();
  showMessage(`Llegada registrada para ${name}.`);
}

function calculateDifferences() {
  if (competitors.length === 0) return;

  const firstTime = competitors[0].time;

  competitors.forEach((competitor, index) => {
    competitor.position = index + 1;
    competitor.diff = competitor.time - firstTime;
  });
}

function renderResults() {
  if (competitors.length === 0) {
    resultsBody.innerHTML = `
      <tr>
        <td colspan="4" class="empty">No hay competidores registrados aún.</td>
      </tr>
    `;
    return;
  }

  resultsBody.innerHTML = competitors
    .map((competitor, index) => {
      const rowClass = index === 0 ? "first-place" : "";
      return `
        <tr class="${rowClass}">
          <td>${competitor.position}</td>
          <td>${competitor.name}</td>
          <td>${formatTime(competitor.time)}</td>
          <td>${index === 0 ? "00:00:00.000" : formatTime(competitor.diff)}</td>
        </tr>
      `;
    })
    .join("");
}

function showMessage(text) {
  message.textContent = text;
}

startBtn.addEventListener("click", startTimer);
stopBtn.addEventListener("click", stopTimer);
resetBtn.addEventListener("click", resetTimer);
registerBtn.addEventListener("click", registerCompetitor);

competitorNameInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    registerCompetitor();
  }
});

renderResults();