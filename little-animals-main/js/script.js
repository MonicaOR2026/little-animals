/* ==========================================================================
   INDICE (buscar con Ctrl+F la palabra en mayúsculas)
   --------------------------------------------------------------------------
   TINTES    -> caja que cambia de color con 3 botones (verde / azul / rojo)
   PEINADOS  -> lista de objetos con likes, botones + y -  (onclick + innerHTML)
   TONOS     -> un solo botón que intercambia el color de la caja y de la sección
   CLIENTAS  -> formulario (submit) que añade objetos a un array y los pinta
   ========================================================================== */


/* ==========================================================================
   TINTES  ·  Dye tester
   ========================================================================== */

function listenOnTinteGreenButton() {
    const tinteGreenButton = document.getElementById("tinte-green-button");
    tinteGreenButton.addEventListener("click", changeTinteToGreen);
}

function changeTinteToGreen() {
    console.log("Se pulsó el botón Green (tinte)");
    const tinteBox = document.getElementById("tinte-box");
    tinteBox.style.backgroundColor = "green";
}

function listenOnTinteBlueButton() {
    const tinteBlueButton = document.getElementById("tinte-blue-button");
    tinteBlueButton.addEventListener("click", changeTinteToBlue);
}

function changeTinteToBlue() {
    console.log("Se pulsó el botón Blue (tinte)");
    const tinteBox = document.getElementById("tinte-box");
    tinteBox.style.backgroundColor = "blue";
}

function listenOnTinteRedButton() {
    const tinteRedButton = document.getElementById("tinte-red-button");
    tinteRedButton.addEventListener("click", changeTinteToRed);
}

function changeTinteToRed() {
    console.log("Se pulsó el botón Red (tinte)");
    const tinteBox = document.getElementById("tinte-box");
    tinteBox.style.backgroundColor = "red";
}

listenOnTinteGreenButton();
listenOnTinteBlueButton();
listenOnTinteRedButton();


/* ==========================================================================
   PEINADOS  ·  Favourite hairstyles
   ========================================================================== */

// Array inicial de objetos peinado
let peinados = [
    { peinado: "Braids", likes: 1 },
    { peinado: "Events", likes: 2 },
    { peinado: "Buns", likes: 3 },
];

function showPeinados() {
    const peinadoListContainer = document.getElementById("peinado-list-container");

    let allPeinados = "";

    for (let i = 0; i < peinados.length; i++) {
        allPeinados += `
            <div class="peinado-list-card">
                <p>${peinados[i].peinado}</p>
                <p>(${peinados[i].likes} likes)</p>
                <button onclick="addLikeToPeinado(${i})">+</button>
                <button onclick="removeLikeFromPeinado(${i})">-</button>
            </div>
        `;
    }

    peinadoListContainer.innerHTML = allPeinados;
}

function removeLikeFromPeinado(id) {
    console.log(`Se pulsó el botón - del peinado ${id}`);

    if (peinados[id].likes == 0) return;

    peinados[id].likes--;

    showPeinados();
}

function addLikeToPeinado(id) {
    console.log(`Se pulsó el botón + del peinado ${id}`);

    peinados[id].likes++;

    showPeinados();
}

showPeinados();


/* ==========================================================================
   TONOS  ·  Tone swap
   ========================================================================== */

const TONO_LILAC = "rgb(206, 116, 214)"; // mismo lila de la cabecera de la web
let tonoColor = "lilac";

function listenOnTonoChangeButton() {
    const tonoChangeButton = document.getElementById("tono-change-button");
    tonoChangeButton.addEventListener("click", changeTonos);
}

function changeTonos() {
    console.log(`Se pulsó el botón para cambiar el tono del fondo a ${tonoColor}`);
    const tonoBox = document.getElementById("tono-box");
    const tonoSection = document.getElementById("tono-section");

    if (tonoColor == "lilac") {
        tonoColor = "white";
        tonoBox.style.backgroundColor = TONO_LILAC;
        tonoSection.style.backgroundColor = "white";
        return;
    }

    tonoColor = "lilac";
    tonoBox.style.backgroundColor = "white";
    tonoSection.style.backgroundColor = TONO_LILAC;
}

listenOnTonoChangeButton();


/* ==========================================================================
   CLIENTAS  ·  Loyalty clients
   ========================================================================== */

// Array inicial de objetos clienta
let clientas = [
    { clienta: "Laura", points: 30 },
    { clienta: "Carmen", points: 25 },
    { clienta: "Sofía", points: 20 },
];

function listenOnClientaFormSubmit() {
    const clientaForm = document.getElementById("clienta-form");
    clientaForm.addEventListener("submit", addClienta);
}

function addClienta(event) {
    event.preventDefault();
    const clienta = event.target.clienta.value;
    const points = event.target.points.value;

    if (!clienta || !points) {
        console.log("Faltan datos.");
        return;
    }

    const newClienta = {
        clienta: clienta, points: points
    };

    clientas.push(newClienta);

    console.log(`Se ha añadido la clienta ${clienta}`);

    showClientas();
}

function showClientas() {
    const clientaListContainer = document.getElementById("clienta-list-container");

    let allClientas = "";

    for (let i = 0; i < clientas.length; i++) {
        allClientas += `
            <div class="clienta-list-card">
                <p>${clientas[i].clienta}</p>
                <p>(${clientas[i].points} points)</p>
            </div>
        `;
    }

    clientaListContainer.innerHTML = allClientas;
}

showClientas();
listenOnClientaFormSubmit();


/* ##########################################################################
   EXTRAS (no son de examen, son para practicar)
   ABIERTO     -> dice si el salón está abierto ahora mismo (usa Date)
   RULETA      -> peinado aleatorio (usa Math.random)
   PRESUPUESTO -> suma los servicios marcados (usa checkboxes y un bucle for)
   ########################################################################## */


/* ==========================================================================
   ABIERTO  ·  Are we open?
   Horario: lunes a viernes 9:30 - 20:00 / sábado 9:30 - 14:00
   ========================================================================== */

function checkIfOpen() {
    const abiertoMessage = document.getElementById("abierto-message");

    const now = new Date();
    const day = now.getDay(); // 0 = domingo, 1 = lunes ... 6 = sábado
    const minutesNow = now.getHours() * 60 + now.getMinutes(); // pasamos la hora a minutos

    const opens = 9 * 60 + 30; // 9:30
    let closes = 0;

    if (day >= 1 && day <= 5) {
        closes = 20 * 60; // 20:00
    } else if (day == 6) {
        closes = 14 * 60; // 14:00
    }

    // Si closes sigue en 0 es domingo: nunca se cumple la condición
    if (minutesNow >= opens && minutesNow < closes) {
        abiertoMessage.textContent = "✂️ Yes, we're open! Come on in!";
    } else {
        abiertoMessage.textContent = "😴 We're closed right now. See you soon!";
    }
}

checkIfOpen();


/* ==========================================================================
   RULETA  ·  Hairstyle roulette
   ========================================================================== */

const ruletaOptions = [
    "💆‍♀️ Braids",
    "🎉 Event hairstyle",
    "✨ Permanent straightening",
    "🎨 A new colour",
    "✂️ A fresh haircut",
    "🌟 Highlights",
    "👑 A pretty bun",
];

function listenOnRuletaButton() {
    const ruletaButton = document.getElementById("ruleta-button");
    ruletaButton.addEventListener("click", spinRuleta);
}

function spinRuleta() {
    const ruletaResult = document.getElementById("ruleta-result");

    // Math.random() da un número entre 0 y 1, lo multiplicamos por el nº de opciones
    // y Math.floor() lo redondea hacia abajo para tener una posición válida del array
    const randomPosition = Math.floor(Math.random() * ruletaOptions.length);

    console.log(`La ruleta ha elegido la posición ${randomPosition}`);

    ruletaResult.textContent = ruletaOptions[randomPosition];
}

listenOnRuletaButton();


/* ==========================================================================
   PRESUPUESTO  ·  Price calculator
   ========================================================================== */

function listenOnPresupuestoChecks() {
    const checks = document.querySelectorAll(".presupuesto-check");

    for (let i = 0; i < checks.length; i++) {
        checks[i].addEventListener("change", calculatePresupuesto);
    }
}

function calculatePresupuesto() {
    const checks = document.querySelectorAll(".presupuesto-check");
    const presupuestoTotal = document.getElementById("presupuesto-total");

    let total = 0;

    for (let i = 0; i < checks.length; i++) {
        if (checks[i].checked) {
            total += Number(checks[i].value); // value viene como texto, lo pasamos a número
        }
    }

    console.log(`Nuevo total: ${total} €`);

    presupuestoTotal.textContent = `Total: ${total} €`;
}

listenOnPresupuestoChecks();


/* ==========================================================================
   CITA  ·  Book your appointment   (EXTRA GRANDE)
   Qué hace:
     1. Rellena el desplegable de servicios con un array de objetos.
     2. Genera las horas disponibles según el día (sábado cierra antes, domingo cerrado).
     3. Desactiva las horas que ya están reservadas.
     4. Valida el formulario y enseña mensajes de error / éxito.
     5. Guarda las citas en localStorage (siguen ahí al recargar la página).
     6. Pinta la lista ordenada, con botón para cancelar y el total a pagar.
   ========================================================================== */

const CITA_STORAGE_KEY = "citas-mooneria";

// Servicios y precios (los mismos que en "Services and prices")
const citaServices = [
    { name: "Haircut", price: 15 },
    { name: "Dye", price: 35 },
    { name: "Highlights", price: 60 },
    { name: "Hairstyle", price: 25 },
];

// ---------- Guardar y cargar (localStorage) ----------

function loadCitas() {
    try {
        const saved = localStorage.getItem(CITA_STORAGE_KEY);
        if (saved) return JSON.parse(saved);
    } catch (error) {
        console.log("No se pudieron cargar las citas guardadas");
    }
    return [];
}

function saveCitas() {
    try {
        localStorage.setItem(CITA_STORAGE_KEY, JSON.stringify(citas));
    } catch (error) {
        console.log("No se pudieron guardar las citas");
    }
}

let citas = loadCitas();

// ---------- Preparar el formulario ----------

function fillCitaServices() {
    const citaService = document.getElementById("cita-service");

    let options = `<option value="">Choose a service</option>`;

    for (let i = 0; i < citaServices.length; i++) {
        options += `<option value="${i}">${citaServices[i].name} (${citaServices[i].price} €)</option>`;
    }

    citaService.innerHTML = options;
}

// Devuelve la fecha de hoy en formato AAAA-MM-DD (el que usa input type="date")
function getTodayString() {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");
    const day = String(today.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

function setCitaMinDate() {
    const citaDate = document.getElementById("cita-date");
    citaDate.min = getTodayString(); // no se puede elegir un día pasado
}

// ---------- Horas disponibles ----------

// Devuelve las horas de un día: ["09:30", "10:00", ...]
function getCitaSlots(dateValue) {
    const day = new Date(dateValue + "T00:00").getDay(); // 0 domingo ... 6 sábado

    if (day == 0) return []; // domingo cerrado

    const opens = 9 * 60 + 30; // 9:30
    let closes = 20 * 60;      // lunes a viernes: 20:00

    if (day == 6) closes = 14 * 60; // sábado: 14:00

    const slots = [];

    // una cita cada 30 minutos; la última tiene que empezar 30 min antes de cerrar
    for (let minutes = opens; minutes < closes; minutes += 30) {
        const hh = String(Math.floor(minutes / 60)).padStart(2, "0");
        const mm = String(minutes % 60).padStart(2, "0");
        slots.push(`${hh}:${mm}`);
    }

    return slots;
}

function isSlotTaken(dateValue, timeValue) {
    // some() devuelve true si ALGUNA cita cumple la condición
    return citas.some(function (cita) {
        return cita.date == dateValue && cita.time == timeValue;
    });
}

function updateCitaTimes() {
    const citaDate = document.getElementById("cita-date").value;
    const citaTime = document.getElementById("cita-time");

    if (!citaDate) {
        citaTime.innerHTML = `<option value="">Choose a date first</option>`;
        return;
    }

    const slots = getCitaSlots(citaDate);

    if (slots.length == 0) {
        citaTime.innerHTML = `<option value="">We are closed that day</option>`;
        return;
    }

    let options = `<option value="">Choose a time</option>`;

    for (let i = 0; i < slots.length; i++) {
        if (isSlotTaken(citaDate, slots[i])) {
            options += `<option value="${slots[i]}" disabled>${slots[i]} (booked)</option>`;
        } else {
            options += `<option value="${slots[i]}">${slots[i]}</option>`;
        }
    }

    citaTime.innerHTML = options;
}

// ---------- Mensajes ----------

function showCitaMessage(text, type) {
    const citaMessage = document.getElementById("cita-message");
    citaMessage.textContent = text;
    citaMessage.className = type; // "cita-error" o "cita-ok"
}

// ---------- Reservar ----------

function handleCitaSubmit(event) {
    event.preventDefault();

    const name = document.getElementById("cita-name").value.trim();
    const serviceIndex = document.getElementById("cita-service").value;
    const date = document.getElementById("cita-date").value;
    const time = document.getElementById("cita-time").value;

    // --- Validaciones ---
    if (name.length < 2) {
        showCitaMessage("Please write your name (at least 2 letters).", "cita-error");
        return;
    }

    if (serviceIndex === "") {
        showCitaMessage("Please choose a service.", "cita-error");
        return;
    }

    if (!date) {
        showCitaMessage("Please choose a date.", "cita-error");
        return;
    }

    if (date < getTodayString()) {
        showCitaMessage("That day has already passed.", "cita-error");
        return;
    }

    if (getCitaSlots(date).length == 0) {
        showCitaMessage("Sorry, we are closed on Sundays.", "cita-error");
        return;
    }

    if (!time) {
        showCitaMessage("Please choose a time.", "cita-error");
        return;
    }

    if (isSlotTaken(date, time)) {
        showCitaMessage("Sorry, that time is already booked.", "cita-error");
        updateCitaTimes();
        return;
    }

    // --- Todo correcto: creamos la cita ---
    const service = citaServices[serviceIndex];

    const newCita = {
        id: Date.now(), // número único para poder cancelarla luego
        name: name,
        service: service.name,
        price: service.price,
        date: date,
        time: time,
    };

    citas.push(newCita);
    saveCitas();

    console.log(`Nueva cita de ${name}: ${service.name} el ${date} a las ${time}`);

    showCitaMessage(`✅ Thank you ${name}! Your appointment is booked.`, "cita-ok");

    document.getElementById("cita-form").reset();
    updateCitaTimes();
    showCitas();
}

// ---------- Cancelar ----------

function cancelCita(id) {
    const wantsToCancel = confirm("Do you want to cancel this appointment?");

    if (!wantsToCancel) return;

    // filter() se queda con todas las citas menos la que tiene ese id
    citas = citas.filter(function (cita) {
        return cita.id != id;
    });

    saveCitas();

    console.log(`Cita ${id} cancelada`);

    showCitaMessage("Appointment cancelled.", "cita-ok");
    updateCitaTimes();
    showCitas();
}

// ---------- Pintar la lista ----------

function formatCitaDate(dateValue) {
    return new Date(dateValue + "T00:00").toLocaleDateString("en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long",
    });
}

function showCitas() {
    const citaListContainer = document.getElementById("cita-list-container");
    const citaCount = document.getElementById("cita-count");
    const citaTotal = document.getElementById("cita-total");

    // ordenamos por fecha y hora (copiamos el array con [...citas] para no desordenar el original)
    const sorted = [...citas].sort(function (a, b) {
        return (a.date + a.time).localeCompare(b.date + b.time);
    });

    citaCount.textContent = `(${sorted.length})`;

    if (sorted.length == 0) {
        citaListContainer.innerHTML = `<p class="cita-empty">You have no appointments yet 💇‍♀️</p>`;
        citaTotal.textContent = "";
        return;
    }

    let allCitas = "";
    let total = 0;

    for (let i = 0; i < sorted.length; i++) {
        total += sorted[i].price;

        allCitas += `
            <div class="cita-card">
                <div>
                    <p><strong>${sorted[i].name}</strong> · ${sorted[i].service} (${sorted[i].price} €)</p>
                    <p>📅 ${formatCitaDate(sorted[i].date)} · 🕒 ${sorted[i].time}</p>
                </div>
                <button class="cita-cancel" onclick="cancelCita(${sorted[i].id})">Cancel</button>
            </div>
        `;
    }

    citaListContainer.innerHTML = allCitas;
    citaTotal.textContent = `Total to pay: ${total} €`;
}

// ---------- Arrancar ----------

function listenOnCitaForm() {
    document.getElementById("cita-form").addEventListener("submit", handleCitaSubmit);
    document.getElementById("cita-date").addEventListener("change", updateCitaTimes);
}

fillCitaServices();
setCitaMinDate();
listenOnCitaForm();
showCitas();
