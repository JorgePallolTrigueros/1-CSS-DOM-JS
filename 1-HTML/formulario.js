"use strict";

const formulario = document.querySelector("form");
const estado = document.getElementById("estado");
const hoy = new Date();
const local = new Date(hoy.getTime() - hoy.getTimezoneOffset() * 60000);
document.getElementById("fecha").max = local.toISOString().slice(0, 10);

formulario.addEventListener("input", () => {
  estado.textContent = "";
});

formulario.addEventListener("submit", evento => {
  evento.preventDefault();
  estado.textContent = "Campos válidos. La prueba ha terminado sin enviar datos.";
});
