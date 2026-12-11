const mapSearch = (place) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

const days = [
  {
    number: "01",
    heading: "Llegada & centro histórico",
    summary: "Pasea por el centro y disfruta de una primera noche romana.",
    foodArea: "Centro histórico",
    events: [
      { time: "Inicio", title: "Llegada y pausa en el alojamiento" },
      { time: "—", title: "Comida", place: "Centro storico Rome", note: "Busca una opción asequible por la zona." },
      { time: "—", title: "Piazza del Popolo", place: "Piazza del Popolo Rome" },
      { time: "Atardecer", title: "Pincio", place: "Terrazza del Pincio Rome" },
      { time: "—", title: "Piazza di Spagna", place: "Piazza di Spagna Rome" },
      { time: "Noche", title: "Cena", place: "Piazza di Spagna Rome", note: "Busca una opción asequible por la zona." },
      { time: "—", title: "Fontana di Trevi", place: "Trevi Fountain Rome" }
    ]
  },
  {
    number: "02",
    heading: "Vaticano & Villa Borghese",
    summary: "Arte por la mañana; parque y luces al caer la tarde.",
    foodArea: "Borgo Pio / Vaticano",
    events: [
      { time: "Mañana", title: "Museos Vaticanos & Capilla Sixtina", place: "Vatican Museums Rome" },
      { time: "—", title: "Basílica de San Pedro", place: "St Peter's Basilica Rome" },
      { time: "—", title: "Paseo por Borgo Pio", place: "Borgo Pio Rome" },
      { time: "—", title: "Comida", place: "Borgo Pio Rome", note: "Busca una opción asequible por la zona." },
      { time: "Tarde", title: "Bicicletas en Villa Borghese", place: "Villa Borghese Rome" },
      { time: "—", title: "Christmas World", place: "Christmas World Rome" },
      { time: "—", title: "Cena", place: "Rome", note: "Elige según dónde termine el paseo." }
    ]
  },
  {
    number: "03",
    heading: "La Roma antigua",
    summary: "Piedra, historia y una tarde al otro lado del río.",
    foodArea: "Monti",
    events: [
      { time: "Mañana", title: "Coliseo", place: "Colosseum Rome" },
      { time: "—", title: "Foro Romano & Palatino", place: "Roman Forum Rome" },
      { time: "—", title: "Comida en Monti", place: "Monti Rome", note: "Busca una opción asequible por la zona." },
      { time: "—", title: "Piazza Venezia", place: "Piazza Venezia Rome" },
      { time: "—", title: "Campidoglio", place: "Piazza del Campidoglio Rome" },
      { time: "—", title: "Trastevere & cena", place: "Trastevere Rome", note: "Busca una opción asequible por la zona." }
    ]
  },
  {
    number: "04",
    heading: "Plazas & luces de Navidad",
    summary: "Centro histórico por la mañana; Big Bus desde la tarde.",
    foodArea: "Campo de’ Fiori / Piazza Navona",
    events: [
      { time: "Mañana", title: "Panteón", place: "Pantheon Rome" },
      { time: "—", title: "Piazza Navona & mercado navideño", place: "Piazza Navona Rome" },
      { time: "—", title: "Campo de’ Fiori", place: "Campo de' Fiori Rome" },
      { time: "—", title: "Comida & café", place: "Campo de' Fiori Rome", note: "Busca una opción asequible por la zona." },
      { time: "Tarde", title: "Big Bus", place: "Big Bus Rome", note: "Pase de 24 horas." },
      { time: "—", title: "Piazza Navona iluminada", place: "Piazza Navona Rome" },
      { time: "—", title: "Cena", place: "Piazza Navona Rome", note: "Busca una opción asequible por la zona." }
    ]
  },
  {
    number: "05",
    heading: "Último paseo & despedida",
    summary: "Una jornada flexible para cerrar el recorrido.",
    foodArea: "Termini / Santa Maria Maggiore",
    events: [
      { time: "Mañana", title: "Santa Maria Maggiore", place: "Basilica Papale di Santa Maria Maggiore Rome" },
      { time: "Si encaja", title: "Big Bus", place: "Big Bus Rome", note: "Comprueba la validez y las condiciones del pase." },
      { time: "—", title: "Comida", place: "Termini Rome", note: "Busca una opción asequible por la zona." },
      { time: "—", title: "Tiempo para organizar el regreso" },
      { time: "—", title: "Traslado al aeropuerto", note: "Consulta las opciones y horarios oficiales según tu viaje." }
    ]
  }
];

const checklistItems = [
  "Documentación de viaje",
  "Consultar entradas de los Museos Vaticanos",
  "Consultar entradas del Coliseo",
  "Plan de desplazamiento",
  "Cargador y batería externa",
  "Calzado cómodo y ropa de abrigo"
];
const storageKey = "roma-checklist-v1";
const dayNav = document.querySelector("#day-nav");
const dayPanel = document.querySelector("#day-panel");
const dayCount = document.querySelector("#day-count");
const previousButton = document.querySelector("#previous-day");
const nextButton = document.querySelector("#next-day");
const checklist = document.querySelector("#checklist");
const progressLabel = document.querySelector("#progress-label");
const progressBar = document.querySelector("#progress-bar");
const progressFill = document.querySelector("#progress-fill");
let selectedDay = 0;

function renderDayNav() {
  dayNav.innerHTML = days.map((day, index) => `
    <button class="day-tab" type="button" data-day="${index}" aria-current="${index === selectedDay ? "date" : "false"}" aria-label="Día ${day.number} del itinerario">
      <span class="tab-day">DÍA</span><span class="tab-date">${day.number}</span>
    </button>
  `).join("");
}

function renderDay() {
  const day = days[selectedDay];
  dayPanel.innerHTML = `
    <header class="day-panel-header">
      <h3>${day.heading}</h3>
      <p>${day.summary}</p>
    </header>
    <ol class="timeline">
      ${day.events.map((event) => `
        <li class="timeline-item">
          <span class="timeline-time">${event.time}</span>
          <div class="timeline-copy">
            <strong>${event.title}</strong>
            ${event.note ? `<p>${event.note}</p>` : ""}
          </div>
          ${event.place ? `<a class="map-icon" href="${mapSearch(event.place)}" target="_blank" rel="noopener noreferrer" aria-label="Abrir ${event.title} en Google Maps">↗</a>` : "<span></span>"}
        </li>
      `).join("")}
    </ol>
    <div class="day-extras">
      <div class="extra-card">
        <p class="eyebrow">PARA COMER · ${day.foodArea}</p>
        <p>Busca trattorias, pizzerías o cafés de la zona y comprueba la carta para mantenerte en un máximo de 25&nbsp;€/persona. Los resultados y precios pueden variar.
          <br><a href="${mapSearch(`budget friendly restaurants near ${day.foodArea} Rome under 25 euros`)}" target="_blank" rel="noopener noreferrer">Buscar opciones en Google Maps ↗</a>
        </p>
      </div>
      ${selectedDay === 4 ? `<div class="extra-card"><p class="eyebrow">TRASLADO AL AEROPUERTO</p><p>El Leonardo Express conecta Termini con Fiumicino. Consulta horarios y condiciones actualizados en los canales oficiales.</p></div>` : ""}
    </div>
  `;
  dayNav.querySelectorAll(".day-tab").forEach((tab, index) => {
    tab.setAttribute("aria-current", index === selectedDay ? "date" : "false");
  });
  dayCount.textContent = `${String(selectedDay + 1).padStart(2, "0")} / 05`;
  previousButton.disabled = selectedDay === 0;
  nextButton.disabled = selectedDay === days.length - 1;
}

function selectDay(index) {
  selectedDay = Math.max(0, Math.min(days.length - 1, index));
  renderDay();
}

function readChecklist() {
  try {
    const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
    return Array.isArray(stored) ? stored : [];
  } catch (error) {
    console.warn("No se pudo leer el progreso guardado de la checklist.", error);
    return [];
  }
}

function updateProgress() {
  const checked = checklist.querySelectorAll('input[type="checkbox"]:checked').length;
  progressLabel.textContent = `${checked} / ${checklistItems.length}`;
  progressBar.setAttribute("aria-valuenow", String(checked));
  progressFill.style.width = `${(checked / checklistItems.length) * 100}%`;
}

function renderChecklist() {
  const saved = new Set(readChecklist());
  checklist.innerHTML = checklistItems.map((item, index) => `
    <li>
      <label class="check-label">
        <input type="checkbox" data-index="${index}" ${saved.has(index) ? "checked" : ""}>
        <span class="checkmark" aria-hidden="true">✓</span>
        <span class="check-text">${item}</span>
      </label>
    </li>
  `).join("");
  updateProgress();
}

dayNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-day]");
  if (button) selectDay(Number(button.dataset.day));
});
previousButton.addEventListener("click", () => selectDay(selectedDay - 1));
nextButton.addEventListener("click", () => selectDay(selectedDay + 1));
checklist.addEventListener("change", (event) => {
  if (!event.target.matches('input[type="checkbox"]')) return;
  const checkedItems = [...checklist.querySelectorAll('input[type="checkbox"]:checked')]
    .map((input) => Number(input.dataset.index));
  try {
    localStorage.setItem(storageKey, JSON.stringify(checkedItems));
  } catch (error) {
    console.error("No se pudo guardar el progreso de la checklist.", error);
  }
  updateProgress();
});

renderDayNav();
renderDay();
renderChecklist();

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("./sw.js").catch((error) => {
    console.error("No se pudo preparar el acceso sin conexión.", error);
  });
}
