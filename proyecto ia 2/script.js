// =============================
// Navegación entre secciones
// =============================
function mostrarSeccion(id) {
  document.querySelectorAll("main section").forEach(sec => {
    sec.classList.add("hidden");
    sec.classList.remove("visible");
  });
  document.getElementById(id).classList.remove("hidden");
  document.getElementById(id).classList.add("visible");
}

// =============================
// Simulación de red
// =============================
let usageChartCtx = document.getElementById("usageChart").getContext("2d");
let usageChart = new Chart(usageChartCtx, {
  type: 'line',
  data: {
    labels: [],
    datasets: [{
      label: 'Uso de Red (%)',
      data: [],
      borderColor: 'blue',
      borderWidth: 2,
      fill: false
    }]
  }
});

function actualizarUsoRed() {
  let usage = Math.floor(Math.random() * 100);
  document.getElementById("networkUsage").textContent = usage + "%";

  let now = new Date().toLocaleTimeString();
  usageChart.data.labels.push(now);
  usageChart.data.datasets[0].data.push(usage);

  if (usageChart.data.labels.length > 10) {
    usageChart.data.labels.shift();
    usageChart.data.datasets[0].data.shift();
  }

  usageChart.update();
}

setInterval(actualizarUsoRed, 2000);

// =============================
// Simulación de dispositivos
// =============================
const devices = ["PC - Juan", "Laptop - Ana", "Smartphone - Pedro", "Smart TV"];
let deviceList = document.getElementById("deviceList");

devices.forEach(d => {
  let li = document.createElement("li");
  li.textContent = d;
  deviceList.appendChild(li);
});

// =============================
// Seguridad
// =============================
function bloquearIntruso() {
  document.getElementById("securityStatus").textContent = "Intruso bloqueado 🚫";
}

function toggleParental() {
  let status = document.getElementById("securityStatus");
  if (status.textContent.includes("Parental")) {
    status.textContent = "Estado: Seguro ✅";
  } else {
    status.textContent = "Control parental activo 👪";
  }
}

// =============================
// IA - Modos
// =============================
let modos = ["Equilibrado", "Gaming", "Ahorro de energía", "Streaming"];
let idxModo = 0;

function cambiarModo() {
  idxModo = (idxModo + 1) % modos.length;
  document.getElementById("aiMode").textContent = modos[idxModo];
}
