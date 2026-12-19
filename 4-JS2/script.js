"use strict";

const totales = Marcador.sumarPuntos(Marcador.puntuaciones);
const filas = totales.map((equipo, i) => ({
  ...equipo,
  jornadas: Marcador.puntuaciones[i].puntos.join(" · ")
}));
const boton = document.getElementById("orden");
const tabla = document.getElementById("equipos");

function mostrar(ordenados) {
  const equipos = ordenados
    ? [...filas].sort((a, b) => b.puntosTotales - a.puntosTotales)
    : filas;
  tabla.replaceChildren();
  for (const equipo of equipos) {
    const fila = document.createElement("tr");
    const nombre = document.createElement("th");
    nombre.scope = "row";
    nombre.textContent = equipo.equipo;
    const jornadas = document.createElement("td");
    jornadas.textContent = equipo.jornadas;
    const total = document.createElement("td");
    total.textContent = equipo.puntosTotales;
    fila.append(nombre, jornadas, total);
    tabla.append(fila);
  }
  boton.setAttribute("aria-pressed", String(ordenados));
  document.getElementById("total").setAttribute("aria-sort", ordenados ? "descending" : "none");
  document.getElementById("resultado").textContent = ordenados ? "De mayor a menor puntuación" : "Orden original";
}

boton.addEventListener("click", () => mostrar(boton.getAttribute("aria-pressed") !== "true"));
mostrar(false);
