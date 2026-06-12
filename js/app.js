const app = document.getElementById("app");
const login = document.getElementById("loginScreen");
const loginBtn = document.getElementById("loginBtn");
const toast = document.getElementById("toast");
const pageTitle = document.getElementById("pageTitle");
const pageEyebrow = document.getElementById("pageEyebrow");
const sidebar = document.getElementById("sidebar");

const titles = {
  dashboard: ["Dashboard", "Visão geral"],
  tasks: ["Tarefas", "Fluxo principal"],
  pomodoro: ["Pomodoro", "Modo foco"],
  achievements: ["Conquistas", "Gamificação"],
  reports: ["Relatórios", "Análise de dados"],
  profile: ["Perfil", "Conta e evolução"]
};

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function goPage(id) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  document.getElementById(id)?.classList.add("active");

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.page === id);
  });

  if (titles[id]) {
    pageTitle.textContent = titles[id][0];
    pageEyebrow.textContent = titles[id][1];
  }

  sidebar.classList.remove("open");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
}

loginBtn?.addEventListener("click", () => {
  login.classList.remove("active");
  app.classList.add("show");
  showToast("Bem-vindo ao FocusFlow.");
});

function logout() {
  app.classList.remove("show");
  login.classList.add("active");
  goPage("dashboard");
  showToast("Você saiu da conta.");
}

document.getElementById("logoutSide")?.addEventListener("click", logout);
document.getElementById("logoutTop")?.addEventListener("click", logout);
document.getElementById("logoutProfile")?.addEventListener("click", logout);

document.querySelectorAll(".nav-item, .go-page").forEach(button => {
  button.addEventListener("click", () => {
    goPage(button.dataset.page);
  });
});

document.getElementById("menuToggle")?.addEventListener("click", () => {
  sidebar.classList.toggle("open");
});

function toggleTheme() {
  document.body.classList.toggle("light");

  localStorage.setItem(
    "ff-theme",
    document.body.classList.contains("light") ? "light" : "dark"
  );

  drawCharts(true);
}

document.getElementById("themeToggle")?.addEventListener("click", toggleTheme);
document.getElementById("themeToggleProfile")?.addEventListener("click", toggleTheme);

if (localStorage.getItem("ff-theme") === "light") {
  document.body.classList.add("light");
}

let total = 1500;
let left = 1500;
let running = false;
let interval = null;

const timerText = document.getElementById("timerText");
const timerCircle = document.getElementById("timerCircle");
const circumference = 578;

function formatTime(seconds) {
  return String(Math.floor(seconds / 60)).padStart(2, "0") + ":" +
    String(seconds % 60).padStart(2, "0");
}

function renderTimer() {
  if (timerText) {
    timerText.textContent = formatTime(left);
  }

  if (timerCircle) {
    timerCircle.style.strokeDashoffset =
      circumference - (left / total) * circumference;
  }
}

function startTimer() {
  if (running) return;

  running = true;

  interval = setInterval(() => {
    left--;
    renderTimer();

    if (left <= 0) {
      clearInterval(interval);
      running = false;
      left = total;
      renderTimer();
      showToast("Ciclo concluído! +50 XP adicionados.");
    }
  }, 1000);
}

function pauseTimer() {
  clearInterval(interval);
  running = false;
}

function resetTimer() {
  clearInterval(interval);
  running = false;
  left = total;
  renderTimer();
}

document.getElementById("startTimer")?.addEventListener("click", startTimer);
document.getElementById("pauseTimer")?.addEventListener("click", pauseTimer);
document.getElementById("resetTimer")?.addEventListener("click", resetTimer);

renderTimer();

let charts = [];

function css(variable) {
  return getComputedStyle(document.body).getPropertyValue(variable).trim();
}

function drawCharts(redraw = false) {
  if (redraw) {
    charts.forEach(chart => chart.destroy());
    charts = [];
    document.querySelectorAll("canvas").forEach(canvas => delete canvas.dataset.ready);
  }

  if (typeof Chart === "undefined") return;

  const text = css("--text");
  const muted = css("--muted");
  const primary = css("--primary2");
  const success = css("--success");
  const warning = css("--warning");

  const bar = document.getElementById("barChart");

  if (bar && !bar.dataset.ready) {
    bar.dataset.ready = "1";

    charts.push(new Chart(bar, {
      type: "bar",
      data: {
        labels: ["Seg", "Ter", "Qua", "Qui", "Sex", "Sáb", "Dom"],
        datasets: [{
          label: "Horas",
          data: [2, 4, 3, 5, 4, 2, 3],
          backgroundColor: primary,
          borderRadius: 12
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            labels: {
              color: text
            }
          }
        },
        scales: {
          x: {
            ticks: {
              color: muted
            },
            grid: {
              color: "rgba(148,163,184,.08)"
            }
          },
          y: {
            ticks: {
              color: muted
            },
            grid: {
              color: "rgba(148,163,184,.12)"
            }
          }
        }
      }
    }));
  }

  const donut = document.getElementById("donutChart");

  if (donut && !donut.dataset.ready) {
    donut.dataset.ready = "1";

    charts.push(new Chart(donut, {
      type: "doughnut",
      data: {
        labels: ["IHC", "BD", "ADS", "Revisão"],
        datasets: [{
          data: [35, 25, 25, 15],
          backgroundColor: [primary, success, warning, "#8b5cf6"],
          borderWidth: 0
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: "bottom",
            labels: {
              color: text
            }
          }
        },
        cutout: "68%"
      }
    }));
  }
}

window.addEventListener("load", () => drawCharts());

document.getElementById("addTaskBtn")?.addEventListener("click", () => {
  showToast("Modal de nova tarefa simulado para o teste de usabilidade.");
});

document.querySelectorAll(".task-card").forEach(card => {
  card.addEventListener("click", () => {
    showToast("Tarefa selecionada. Use Pomodoro para iniciar o foco.");
  });
});

document.querySelectorAll(".badge-card").forEach(card => {
  card.addEventListener("click", () => {
    if (card.classList.contains("locked")) {
      showToast("Conquista bloqueada: continue evoluindo.");
    } else {
      showToast("Conquista desbloqueada no perfil.");
    }
  });
});
