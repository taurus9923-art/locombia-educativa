
document.addEventListener("DOMContentLoaded", function () {

    actualizarReloj();
    setInterval(actualizarReloj, 1000);

    activarMenu();
    actualizarAnio();
    cargarIdentidadVisual();

});

function actualizarReloj() {

    const ahora = new Date();

    const hora = new Intl.DateTimeFormat("es-CO", {
        timeZone: "America/Bogota",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true
    }).format(ahora);

    const fecha = new Intl.DateTimeFormat("es-CO", {
        timeZone: "America/Bogota",
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    }).format(ahora);

    const elementoHora = document.getElementById("hora");
    const elementoFecha = document.getElementById("fecha");

    if (elementoHora) elementoHora.textContent = hora;
    if (elementoFecha) elementoFecha.textContent = fecha;

}

function activarMenu() {

    const paginaActual =
        window.location.pathname.split("/").pop()
        || "index.html";

    document.querySelectorAll("nav a").forEach(function (enlace) {

        enlace.classList.remove("active");

        if (enlace.getAttribute("href") === paginaActual) {
            enlace.classList.add("active");
        }

    });

}

function actualizarAnio() {

    const elemento = document.getElementById("anio");

    if (elemento) {
        elemento.textContent = new Date().getFullYear();
    }

}

function calcular() {

    const ejemplo = document.getElementById("ejemplo");
    const resultado = document.getElementById("resultado");

    if (!ejemplo || !resultado) return;

    const valores = ejemplo.value.split(",");

    const favorables = Number(valores[0]);
    const posibles = Number(valores[1]);

    const porcentaje = (favorables / posibles) * 100;

    resultado.textContent =
        "Probabilidad: " + porcentaje.toFixed(2) + "%";

}

function cargarIdentidadVisual() {

    const logo = document.querySelector(".logo");

    if (logo) {

        const imagen = document.createElement("img");

        imagen.src = "img/logo.svg";
        imagen.alt = "CHANCE LOCOMBIA 24/7";
        imagen.style.width = "320px";
        imagen.style.maxWidth = "90%";
        imagen.style.height = "auto";

        imagen.addEventListener("load", function () {
            logo.replaceChildren(imagen);
        });

    }

    const favicon =
        document.querySelector('link[rel="icon"]')
        || document.createElement("link");

    favicon.rel = "icon";
    favicon.type = "image/svg+xml";
    favicon.href = "img/favicon.svg";

    document.head.appendChild(favicon);

}
