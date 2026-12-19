"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const leer = nombre => fs.readFileSync(path.join(__dirname, nombre), "utf8");

function cargar(archivos, entorno = {}) {
  const contexto = vm.createContext(entorno);
  for (const archivo of archivos) {
    vm.runInContext(leer(archivo), contexto, { filename: archivo, timeout: 1000 });
  }
  return contexto;
}

test("las cuatro páginas tienen recursos locales, idioma y enlaces válidos", () => {
  for (const carpeta of ["1-HTML", "2-CSS", "3-JS1", "4-JS2"]) {
    const html = leer(carpeta + "/index.html");
    assert.match(html, /<html lang="es">/);
    assert.equal(html.match(/<h1>/g).length, 1);
    const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
    assert.equal(new Set(ids).size, ids.length);
    for (const [, enlace] of html.matchAll(/(?:src|href)="([^"]+)"/g)) {
      if (enlace.startsWith("#")) assert.ok(ids.includes(enlace.slice(1)), enlace);
      else if (!enlace.startsWith("mailto:")) {
        assert.doesNotMatch(enlace, /^(?:[a-z]+:|\/\/)/i);
        assert.ok(fs.statSync(path.join(__dirname, carpeta, enlace)).isFile());
      }
    }
  }
});

test("el formulario asocia etiquetas, valida los campos y evita enviar datos", () => {
  const html = leer("1-HTML/index.html");
  assert.doesNotMatch(html, /\bstyle=|&nbsp;|<br\b/);
  for (const [, id] of html.matchAll(/<(?:input|textarea) id="([^"]+)"/g)) {
    assert.ok(html.includes('label for="' + id + '"'));
  }
  for (const id of ["nombre", "email", "fecha"]) {
    assert.match(html, new RegExp('<input id="' + id + '"[^>]*required'));
  }
  assert.match(html, /type="email"/);
  assert.match(html, /type="date"/);
  assert.equal(html.match(/<img [^>]+alt="[^"]+"/g).length, 2);
  const manejadores = {};
  const estado = {}, fecha = {};
  const document = {
    querySelector: () => ({ addEventListener(tipo, fn) { manejadores[tipo] = fn; } }),
    getElementById: id => id === "estado" ? estado : fecha
  };
  cargar(["1-HTML/formulario.js"], { document });
  assert.match(fecha.max, /^\d{4}-\d\d-\d\d$/);
  let cancelado = false;
  manejadores.submit({ preventDefault() { cancelado = true; } });
  assert.ok(cancelado);
  assert.match(estado.textContent, /sin enviar/);
  manejadores.input();
  assert.equal(estado.textContent, "");
});

test("academia conserva las columnas, el descanso y la distribución flexible", () => {
  const html = leer("2-CSS/index.html");
  assert.equal(html.match(/scope="col"/g).length, 4);
  assert.equal(html.match(/scope="row"/g).length, 4);
  assert.match(html, /colspan="3">Descanso/);
  const css = leer("2-CSS/style.css");
  assert.match(css, /display:\s*flex/);
  assert.match(css, /flex-wrap:\s*wrap/);
  assert.match(css, /tr:nth-child\(even\)/);
  assert.doesNotMatch(css, /@import|url\(/);
});

test("el número puede ser 0 o 100 y solo se aceptan enteros dentro de los límites", () => {
  const { Juego } = cargar(["3-JS1/juego.js"]);
  for (const valor of ["", " ", null, "-1", "101", "1.5", "1e2", NaN]) {
    assert.equal(Juego.validarEntrada(valor), null);
  }
  for (let i = 0; i <= 100; i++) {
    assert.equal(Juego.validarEntrada(" " + i + " "), i);
    const azar = { random: () => (i + 0.5) / 101, floor: Math.floor };
    assert.equal(cargar(["3-JS1/juego.js"], { Math: azar }).Juego.generarNumero(), i);
  }
});

function partida(respuestas) {
  const mensajes = [], preguntas = [];
  const boton = { addEventListener(tipo, fn) { this[tipo] = fn; } };
  const salida = {};
  cargar(["3-JS1/juego.js", "3-JS1/script.js"], {
    Math: { random: () => 0.5, floor: Math.floor },
    document: { getElementById: id => id === "jugar" ? boton : salida },
    prompt(texto) {
      preguntas.push(texto);
      assert.ok(respuestas.length > 0, "Se pidió un intento adicional");
      return respuestas.shift();
    },
    alert: mensaje => mensajes.push(mensaje)
  });
  assert.equal(preguntas.length, 0);
  boton.click();
  return { mensajes, preguntas, resultado: salida.textContent };
}

test("se puede ganar en el quinto intento con pistas y sin contar entradas inválidas", () => {
  const partidaFinal = partida(["", "101", "10", "90", "40", "60", "50"]);
  assert.match(partidaFinal.mensajes[2], /mayor/);
  assert.match(partidaFinal.mensajes[3], /menor/);
  assert.match(partidaFinal.resultado, /ganado.*5/);
  assert.doesNotMatch(partidaFinal.preguntas[0], /50/);
});

test("cancelar termina la partida y cinco fallos agotan los intentos", () => {
  assert.match(partida([null]).resultado, /cancelada/);
  assert.match(partida(["1", "2", "3", "4", "5"]).resultado, /perdido.*50/);
});

test("los totales conservan el orden y no alteran la entrada", () => {
  const { Marcador } = cargar(["4-JS2/puntos.js"]);
  const original = JSON.stringify(Marcador.puntuaciones);
  const resultado = Marcador.sumarPuntos(Marcador.puntuaciones);
  assert.deepEqual(Array.from(resultado, fila => fila.puntosTotales), [28, 34, 26, 22, 18, 14, 10, 15, 12]);
  resultado.forEach((fila, i) => {
    assert.notEqual(fila, Marcador.puntuaciones[i]);
    assert.equal(fila.equipo, Marcador.puntuaciones[i].equipo);
  });
  assert.equal(JSON.stringify(Marcador.puntuaciones), original);
  assert.equal(Marcador.sumarPuntos([{ equipo: "A", puntos: [] }])[0].puntosTotales, 0);
  assert.throws(() => Marcador.sumarPuntos([{ equipo: "B", puntos: ["2"] }]), /numéricos/);
});

test("el marcador permite ordenar y recuperar la presentación inicial", () => {
  function nodo() {
    return {
      hijos: [],
      append(...nodos) { this.hijos.push(...nodos); },
      replaceChildren() { this.hijos = []; },
      setAttribute(nombre, valor) { this[nombre] = valor; },
      getAttribute(nombre) { return this[nombre]; },
      addEventListener(tipo, fn) { this[tipo] = fn; }
    };
  }
  const elementos = { equipos: nodo(), orden: nodo(), resultado: nodo(), total: nodo() };
  const document = { getElementById: id => elementos[id], createElement: nodo };
  cargar(["4-JS2/puntos.js", "4-JS2/script.js"], { document });
  const nombre = () => elementos.equipos.hijos[0].hijos[0].textContent;
  assert.equal(elementos.equipos.hijos.length, 9);
  assert.equal(nombre(), "Toros Negros");
  elementos.orden.click();
  assert.equal(nombre(), "Amanecer Dorado");
  assert.equal(elementos.total["aria-sort"], "descending");
  elementos.orden.click();
  assert.equal(nombre(), "Toros Negros");
});
