const mapSearch = (place) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;

const days = [
  {
    number: "01",
    heading: "Llegada & centro histórico",
    summary: "Un primer paseo por el centro y sus plazas.",
    foodArea: "Centro histórico",
    events: [
      { time: "12:15", title: "Llegada a la ciudad", description: "Comienza el recorrido por Roma.", place: "Rome city center" },
      { time: "12:15–13:15", title: "Recoger equipaje y salir del aeropuerto", description: "Tiempo previsto para salir de la terminal.", place: "Rome airport arrivals" },
      { time: "13:15–14:15", title: "Traslado al alojamiento", description: "Desplazamiento hacia la zona de estancia, sin indicar una dirección privada.", place: "Rome city center" },
      { time: "14:15–14:45", title: "Dejar el equipaje", description: "Pausa breve antes de salir a explorar.", place: "Rome city center" },
      { time: "14:45–15:30", title: "Comida", description: "Busca una opción asequible por la zona.", place: "Centro storico Rome" },
      { time: "15:30–16:00", title: "Paseo a Piazza del Popolo", description: "Camina hasta una de las grandes plazas de Roma.", place: "Piazza del Popolo Rome" },
      { time: "16:00–16:25", title: "Piazza del Popolo", description: "Tiempo para recorrer la plaza.", place: "Piazza del Popolo Rome" },
      { time: "16:25–16:55", title: "Terrazza del Pincio", description: "Mirador y atardecer.", place: "Terrazza del Pincio Rome" },
      { time: "17:10–18:00", title: "Piazza di Spagna", description: "Paseo por la plaza y sus alrededores.", place: "Piazza di Spagna Rome" },
      { time: "18:00–19:30", title: "Via dei Condotti y Via del Corso", description: "Recorre las calles del centro histórico.", place: "Via dei Condotti and Via del Corso Rome" },
      { time: "19:30–20:45", title: "Paseo y tiempo libre", description: "Disfruta del centro a tu propio ritmo.", place: "Centro storico Rome" },
      { time: "21:00", title: "Cena", description: "Busca una opción asequible por la zona.", place: "Piazza di Spagna Rome" },
      { time: "22:00–22:30", title: "Fontana di Trevi iluminada", description: "Visita la fuente al anochecer.", place: "Trevi Fountain Rome" }
    ]
  },
  {
    number: "02",
    heading: "Vaticano & Villa Borghese",
    summary: "Arte, paseo por el parque y ambiente navideño.",
    foodArea: "Borgo Pio / Vaticano",
    events: [
      { time: "07:00–07:40", title: "Desayuno y salida", description: "Desayuna y dirígete a la primera visita.", place: "Vatican Museums Rome" },
      { time: "08:00–11:00", title: "Museos Vaticanos y Capilla Sixtina", description: "Recorrido por las colecciones y la Capilla Sixtina.", place: "Vatican Museums Rome" },
      { time: "11:00–11:30", title: "Desplazamiento a San Pedro", description: "Paseo hacia la basílica.", place: "St Peter's Basilica Rome" },
      { time: "11:30–12:30", title: "Basílica y Plaza de San Pedro", description: "Visita el interior y la plaza.", place: "St Peter's Basilica Rome" },
      { time: "12:30–13:30", title: "Borgo Pio", description: "Paseo por las calles del barrio.", place: "Borgo Pio Rome" },
      { time: "13:30–14:30", title: "Comida", description: "Busca una opción asequible por la zona.", place: "Borgo Pio Rome" },
      { time: "14:30–15:15", title: "Traslado a Villa Borghese", description: "Dirígete al parque.", place: "Villa Borghese Rome" },
      { time: "15:15–16:15", title: "Bicicletas en Villa Borghese", description: "Alquila una bicicleta y recorre el parque.", place: "Villa Borghese Rome" },
      { time: "16:30–19:30", title: "Evento navideño", description: "Visita una actividad navideña en Villa Borghese.", place: "Villa Borghese Rome" },
      { time: "19:30–20:45", title: "Regreso y paseo", description: "Vuelve hacia el centro y disfruta del recorrido.", place: "Rome city center" },
      { time: "21:00", title: "Cena", description: "Elige una opción asequible según dónde termine el paseo.", place: "Rome city center" }
    ]
  },
  {
    number: "03",
    heading: "La Roma antigua",
    summary: "Monumentos antiguos y paseo por Trastevere.",
    foodArea: "Monti",
    events: [
      { time: "08:00–09:00", title: "Desayuno y desplazamiento", description: "Desayuna y dirígete al área arqueológica.", place: "Colosseum Rome" },
      { time: "09:00–09:30", title: "Llegada y controles", description: "Tiempo para llegar y pasar los controles.", place: "Colosseum Rome" },
      { time: "09:45–11:15", title: "Coliseo", description: "Visita el anfiteatro.", place: "Colosseum Rome" },
      { time: "11:15–13:30", title: "Foro Romano y Palatino", description: "Explora el área arqueológica.", place: "Roman Forum Rome" },
      { time: "13:30–14:00", title: "Paseo hacia Monti", description: "Camina hacia el barrio de Monti.", place: "Monti Rome" },
      { time: "14:00–15:00", title: "Comida", description: "Busca una opción asequible por la zona.", place: "Monti Rome" },
      { time: "15:00–15:30", title: "Recorrer Monti", description: "Pasea por las calles del barrio.", place: "Monti Rome" },
      { time: "15:30–16:00", title: "Piazza Venezia", description: "Visita la plaza y sus alrededores.", place: "Piazza Venezia Rome" },
      { time: "16:00–16:40", title: "Campidoglio y miradores", description: "Recorre la plaza y disfruta de las vistas.", place: "Piazza del Campidoglio Rome" },
      { time: "16:40–17:30", title: "Paseo hacia Trastevere", description: "Cruza hacia el barrio al otro lado del río.", place: "Trastevere Rome" },
      { time: "17:30–19:30", title: "Trastevere", description: "Recorre sus calles y plazas.", place: "Trastevere Rome" },
      { time: "19:30–20:45", title: "Aperitivo y paseo", description: "Disfruta del ambiente del barrio.", place: "Trastevere Rome" },
      { time: "21:00", title: "Cena", description: "Busca una opción asequible por la zona.", place: "Trastevere Rome" }
    ]
  },
  {
    number: "04",
    heading: "Centro histórico & autobús turístico",
    summary: "Plazas históricas, calles del centro y recorrido en autobús.",
    foodArea: "Campo de’ Fiori / Piazza Navona",
    events: [
      { time: "08:15–08:45", title: "Desayuno", description: "Desayuna antes de comenzar el paseo.", place: "Pantheon Rome" },
      { time: "09:00–09:45", title: "Panteón", description: "Visita el monumento y su interior.", place: "Pantheon Rome" },
      { time: "09:45–10:15", title: "Piazza della Rotonda y Piazza di Pietra", description: "Paseo por las plazas cercanas.", place: "Piazza della Rotonda and Piazza di Pietra Rome" },
      { time: "10:15–11:15", title: "Piazza Navona y mercado", description: "Recorre la plaza y el mercado.", place: "Piazza Navona Rome" },
      { time: "11:15–12:00", title: "Campo de’ Fiori", description: "Pasea por la plaza y sus puestos.", place: "Campo de' Fiori Rome" },
      { time: "12:00–13:30", title: "Calles del centro histórico", description: "Explora las calles a tu ritmo.", place: "Centro storico Rome" },
      { time: "14:00–14:45", title: "Comida", description: "Busca una opción asequible por la zona.", place: "Campo de' Fiori Rome" },
      { time: "14:45–15:20", title: "Café", description: "Pausa para tomar un café.", place: "Campo de' Fiori Rome" },
      { time: "15:30–17:30", title: "Autobús turístico", description: "Recorrido en autobús turístico.", place: "Big Bus Rome" },
      { time: "17:30–18:00", title: "Regreso al centro", description: "Vuelve hacia el centro histórico.", place: "Piazza Navona Rome" },
      { time: "18:00–20:30", title: "Piazza Navona iluminada y mercado", description: "Disfruta de la plaza al anochecer.", place: "Piazza Navona Rome" },
      { time: "21:00", title: "Cena", description: "Busca una opción asequible por la zona.", place: "Piazza Navona Rome" }
    ]
  },
  {
    number: "05",
    heading: "Último paseo & despedida",
    summary: "Una última visita y traslado hacia la estación.",
    foodArea: "Termini / Santa Maria Maggiore",
    events: [
      { time: "08:00–08:30", title: "Desayuno", description: "Desayuna antes de dejar el alojamiento.", place: "Rome city center" },
      { time: "08:30–09:00", title: "Salida del alojamiento y equipaje", description: "Deja el equipaje guardado antes de continuar el paseo.", place: "Rome city center" },
      { time: "09:00–10:00", title: "Santa Maria Maggiore", description: "Visita la basílica.", place: "Basilica Papale di Santa Maria Maggiore Rome" },
      { time: "10:00–11:45", title: "Autobús turístico (opcional)", description: "Segundo recorrido, si encaja con los horarios.", place: "Big Bus Rome" },
      { time: "12:00–13:00", title: "Comida cerca de la estación", description: "Busca una opción asequible por la zona.", place: "Roma Termini" },
      { time: "13:00–13:30", title: "Recoger el equipaje", description: "Vuelve al punto donde dejaste el equipaje.", place: "Rome city center" },
      { time: "13:30–14:00", title: "Caminar hacia la estación", description: "Dirígete a la estación principal.", place: "Roma Termini" },
      { time: "14:40", title: "Llegada prevista a la estación", description: "Hora prevista para estar en la estación.", place: "Roma Termini" },
      { time: "15:05–15:37", title: "Traslado ferroviario al aeropuerto", description: "Horario pendiente de confirmar.", place: "Roma Termini airport train" },
      { time: "Después", title: "Controles y embarque", description: "Tiempo restante para los controles y el embarque.", place: "Rome airport departures" }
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
const weatherStatus = document.querySelector("#weather-status");
const weatherCurrent = document.querySelector("#weather-current");
const weatherForecast = document.querySelector("#weather-forecast");
const refreshWeatherButton = document.querySelector("#refresh-weather");
const weatherUrl = "https://api.open-meteo.com/v1/forecast?latitude=41.9028&longitude=12.4964&current=temperature_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Europe%2FRome&forecast_days=6";
const weatherDescriptions = {
  0: { label: "Despejado", icon: "☀️" },
  1: { label: "Mayormente despejado", icon: "🌤️" },
  2: { label: "Parcialmente nuboso", icon: "⛅" },
  3: { label: "Cubierto", icon: "☁️" },
  45: { label: "Niebla", icon: "🌫️" },
  48: { label: "Niebla helada", icon: "🌫️" },
  51: { label: "Llovizna ligera", icon: "🌦️" },
  53: { label: "Llovizna moderada", icon: "🌦️" },
  55: { label: "Llovizna intensa", icon: "🌧️" },
  56: { label: "Llovizna helada ligera", icon: "🌧️" },
  57: { label: "Llovizna helada intensa", icon: "🌧️" },
  61: { label: "Lluvia ligera", icon: "🌧️" },
  63: { label: "Lluvia moderada", icon: "🌧️" },
  65: { label: "Lluvia intensa", icon: "🌧️" },
  66: { label: "Lluvia helada ligera", icon: "🌧️" },
  67: { label: "Lluvia helada intensa", icon: "🌧️" },
  71: { label: "Nevada ligera", icon: "🌨️" },
  73: { label: "Nevada moderada", icon: "🌨️" },
  75: { label: "Nevada intensa", icon: "❄️" },
  77: { label: "Granizo menudo", icon: "🌨️" },
  80: { label: "Chubascos ligeros", icon: "🌦️" },
  81: { label: "Chubascos moderados", icon: "🌧️" },
  82: { label: "Chubascos intensos", icon: "🌧️" },
  85: { label: "Chubascos de nieve ligeros", icon: "🌨️" },
  86: { label: "Chubascos de nieve intensos", icon: "❄️" },
  95: { label: "Tormenta", icon: "⛈️" },
  96: { label: "Tormenta con granizo ligero", icon: "⛈️" },
  99: { label: "Tormenta con granizo intenso", icon: "⛈️" }
};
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
            ${event.description ? `<p>${event.description}</p>` : ""}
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

function formatWeatherTemperature(value) {
  return `${new Intl.NumberFormat("es-ES", { maximumFractionDigits: 1 }).format(value)} °C`;
}

function formatWeatherDate(date) {
  const parsedDate = new Date(`${date}T12:00:00Z`);
  return new Intl.DateTimeFormat("es-ES", {
    weekday: "long",
    day: "numeric",
    month: "short",
    timeZone: "Europe/Rome"
  }).format(parsedDate);
}

function weatherDescription(code) {
  const description = weatherDescriptions[code];
  if (!description) throw new Error(`Código meteorológico no reconocido: ${code}`);
  return description;
}

function validateWeatherData(data) {
  const requiredDailyFields = [
    "time",
    "weather_code",
    "temperature_2m_max",
    "temperature_2m_min",
    "precipitation_probability_max"
  ];
  if (!data || !data.current || !data.daily ||
      requiredDailyFields.some((field) => !Array.isArray(data.daily[field]) || data.daily[field].length < 6)) {
    throw new Error("La respuesta meteorológica está incompleta.");
  }
  if (!Number.isFinite(data.current.temperature_2m) ||
      !Number.isFinite(data.current.apparent_temperature) ||
      !Number.isFinite(data.current.weather_code)) {
    throw new Error("La respuesta no incluye las condiciones actuales.");
  }
  weatherDescription(data.current.weather_code);
  for (let index = 0; index < 6; index += 1) {
    if (!Number.isFinite(data.daily.temperature_2m_max[index]) ||
        !Number.isFinite(data.daily.temperature_2m_min[index])) {
      throw new Error("La respuesta no incluye temperaturas para los seis días.");
    }
    weatherDescription(data.daily.weather_code[index]);
  }
}

function renderWeather(data) {
  const currentCondition = weatherDescription(data.current.weather_code);
  const todayCondition = weatherDescription(data.daily.weather_code[0]);
  const todayRainChance = data.daily.precipitation_probability_max[0];
  const updateTime = data.current.time.slice(11, 16);

  weatherCurrent.innerHTML = `
    <p class="eyebrow">ROMA · AHORA</p>
    <h3><span aria-hidden="true">${currentCondition.icon}</span> ${currentCondition.label}</h3>
    <p><strong>${formatWeatherTemperature(data.current.temperature_2m)}</strong></p>
    <p>Sensación térmica: ${formatWeatherTemperature(data.current.apparent_temperature)} · Máx. ${formatWeatherTemperature(data.daily.temperature_2m_max[0])} · Mín. ${formatWeatherTemperature(data.daily.temperature_2m_min[0])}</p>
    <p class="card-footnote">Hoy: ${todayCondition.label} · Probabilidad de lluvia: ${todayRainChance === null ? "sin dato" : `${todayRainChance}%`}</p>
  `;
  weatherCurrent.setAttribute("aria-busy", "false");

  weatherForecast.innerHTML = data.daily.time.slice(1, 6).map((date, index) => {
    const dataIndex = index + 1;
    const condition = weatherDescription(data.daily.weather_code[dataIndex]);
    const rainChance = data.daily.precipitation_probability_max[dataIndex];
    return `
      <article class="info-card">
        <p class="eyebrow">${index === 0 ? "MAÑANA" : "PREVISIÓN"}</p>
        <h3>${formatWeatherDate(date)}</h3>
        <p><span aria-hidden="true">${condition.icon}</span> ${condition.label}</p>
        <p><strong>Máx. ${formatWeatherTemperature(data.daily.temperature_2m_max[dataIndex])}</strong></p>
        <p><strong>Mín. ${formatWeatherTemperature(data.daily.temperature_2m_min[dataIndex])}</strong></p>
        <p class="card-footnote">Probabilidad de lluvia: ${rainChance === null ? "sin dato" : `${rainChance}%`}</p>
      </article>
    `;
  }).join("");
  weatherStatus.textContent = `Actualizado hoy a las ${updateTime} (hora de Roma).`;
}

async function loadWeather() {
  weatherStatus.textContent = "Cargando el tiempo de Roma…";
  weatherCurrent.setAttribute("aria-busy", "true");
  refreshWeatherButton.disabled = true;
  try {
    const response = await fetch(weatherUrl, { cache: "no-store" });
    if (!response.ok) throw new Error(`El servicio meteorológico respondió con HTTP ${response.status}.`);
    const data = await response.json();
    validateWeatherData(data);
    renderWeather(data);
  } catch (error) {
    weatherStatus.textContent = "No se pudo actualizar el tiempo. Comprueba tu conexión e inténtalo de nuevo.";
    weatherCurrent.setAttribute("aria-busy", "false");
    console.error("Error al cargar el tiempo de Roma.", error);
  } finally {
    refreshWeatherButton.disabled = false;
  }
}

dayNav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-day]");
  if (button) selectDay(Number(button.dataset.day));
});
previousButton.addEventListener("click", () => selectDay(selectedDay - 1));
nextButton.addEventListener("click", () => selectDay(selectedDay + 1));
refreshWeatherButton.addEventListener("click", loadWeather);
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
loadWeather();
window.setInterval(() => {
  if (!document.hidden) loadWeather();
}, 30 * 60 * 1000);

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  navigator.serviceWorker.register("./sw.js").catch((error) => {
    console.error("No se pudo preparar el acceso sin conexión.", error);
  });
}
