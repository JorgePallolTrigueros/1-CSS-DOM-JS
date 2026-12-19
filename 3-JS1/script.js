"use strict";

function adivinaAleatorio() {
  const secreto = Juego.generarNumero();
  let usados = 0;
  let pista = "";

  while (usados < Juego.intentos) {
    const entrada = prompt(pista + "Intento " + (usados + 1) + " de " + Juego.intentos +
      ". Escribe un entero entre 0 y 100.");
    if (entrada === null) return "Partida cancelada.";
    const numero = Juego.validarEntrada(entrada);
    if (numero === null) {
      alert("Introduce un entero del 0 al 100. Conservas este intento.");
      continue;
    }

    usados++;
    const resultado = Juego.comparar(numero, secreto);
    if (resultado === "acierto") {
      const mensaje = "¡Has ganado! El número era " + secreto + ". Intentos utilizados: " + usados + ".";
      alert(mensaje);
      return mensaje;
    }

    pista = "El número es " + resultado + " que " + numero + ". ";
    if (usados < Juego.intentos) alert(pista.trim());
  }

  const mensaje = "Has perdido. El número era " + secreto + ".";
  alert(pista + mensaje);
  return mensaje;
}

const jugar = document.getElementById("jugar");
jugar.addEventListener("click", () => {
  document.getElementById("resultado").textContent = adivinaAleatorio();
  jugar.textContent = "Volver a jugar";
});
