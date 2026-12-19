"use strict";

function generarNumero() {
  return Math.floor(Math.random() * 101);
}

function validarEntrada(texto) {
  if (typeof texto !== "string" && typeof texto !== "number") return null;
  const valor = String(texto).trim();
  if (!/^[0-9]+$/.test(valor)) return null;
  const numero = Number(valor);
  return numero <= 100 ? numero : null;
}

function comparar(numero, secreto) {
  if (numero === secreto) return "acierto";
  return numero < secreto ? "mayor" : "menor";
}

globalThis.Juego = Object.freeze({ generarNumero, validarEntrada, comparar, intentos: 5 });
