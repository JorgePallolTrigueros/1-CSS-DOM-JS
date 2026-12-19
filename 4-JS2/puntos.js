"use strict";

const puntuaciones = [
  { equipo: "Toros Negros", puntos: [1, 3, 4, 2, 10, 8] },
  { equipo: "Amanecer Dorado", puntos: [8, 5, 2, 4, 7, 5, 3] },
  { equipo: "Águilas Plateadas", puntos: [5, 8, 3, 2, 5, 3] },
  { equipo: "Leones Carmesí", puntos: [5, 4, 3, 1, 2, 3, 4] },
  { equipo: "Rosas Azules", puntos: [2, 1, 3, 1, 4, 3, 4] },
  { equipo: "Mantis Verdes", puntos: [1, 4, 5, 1, 3] },
  { equipo: "Ciervos Celestes", puntos: [3, 5, 1, 1] },
  { equipo: "Pavos Reales Coral", puntos: [2, 3, 2, 1, 4, 3] },
  { equipo: "Orcas Moradas", puntos: [2, 3, 3, 4] }
];

function sumarPuntos(equipos) {
  if (!Array.isArray(equipos)) throw new TypeError("Se necesita una lista de equipos.");
  return equipos.map(fila => {
    if (typeof fila?.equipo !== "string" || !fila.equipo.trim() ||
        !Array.isArray(fila.puntos) || !fila.puntos.every(Number.isFinite)) {
      throw new TypeError("Cada equipo necesita un nombre y una lista de puntos numéricos.");
    }
    const puntosTotales = fila.puntos.reduce((suma, puntos) => suma + puntos, 0);
    if (!Number.isFinite(puntosTotales)) throw new RangeError("El total queda fuera de rango.");
    return { equipo: fila.equipo, puntosTotales };
  });
}

globalThis.Marcador = Object.freeze({ puntuaciones, sumarPuntos });
