import { leer } from "./progreso.js?v=63871e498e";

// Demostración de la portada: servidores fijos frente a una nube que crece con la demanda.
// Demanda de ejemplo: servidores que se necesitan en cada hora del día.
const DEMANDA = [1, 1, 1, 1, 1, 2, 3, 5, 7, 8, 9, 10, 9, 8, 8, 9, 10, 9, 7, 5, 4, 3, 2, 1];
const FILAS = 10;
const $ = (id) => document.getElementById(id);
const total = DEMANDA.reduce((a, b) => a + b, 0);
let elastica = false;

const cuadros = Array.from({ length: FILAS * DEMANDA.length }, () => {
  const s = document.createElement("span");
  $("dia").append(s);
  return s;
});

function pintar() {
  const fijos = Number($("fijos").value);
  let usadas = 0, horasCortas = 0;
  DEMANDA.forEach((necesita, hora) => {
    const hay = elastica ? necesita : fijos;
    usadas += Math.min(necesita, hay);
    if (necesita > hay) horasCortas++;
    for (let nivel = 1; nivel <= FILAS; nivel++) {
      cuadros[(FILAS - nivel) * DEMANDA.length + hora].className =
        nivel <= Math.min(necesita, hay) ? "uso" : nivel <= hay ? "ocioso" : nivel <= necesita ? "falta" : "";
    }
  });
  const pagadas = elastica ? total : fijos * DEMANDA.length;
  $("valor").textContent = elastica ? "según la demanda" : fijos;
  $("modo").textContent = elastica ? "Volver a fijos" : "Usar elasticidad";
  $("cuenta").textContent = elastica
    ? `La nube agrega y retira servidores cada hora: paga ${pagadas} horas de servidor, usa ${usadas} y atiende todo.`
    : `Paga ${pagadas} horas de servidor y usa ${usadas}. ` + (horasCortas
      ? `En ${horasCortas} ${horasCortas === 1 ? "hora" : "horas"} no alcanzan.`
      : "Alcanzan siempre, pero muchos quedan sin usar.");
}

$("fijos").addEventListener("input", () => { elastica = false; pintar(); });
$("modo").addEventListener("click", () => { elastica = !elastica; pintar(); });
pintar();

// Avance guardado de los cuadernos que se ejecutan en la página.
for (const fila of document.querySelectorAll("[data-cuaderno]")) {
  const { hechas, total: celdas } = leer(fila.dataset.cuaderno);
  if (!celdas || !hechas.length) continue;
  const avance = fila.querySelector(".avance");
  avance.hidden = false;
  avance.querySelector("progress").max = celdas;
  avance.querySelector("progress").value = hechas.length;
  avance.querySelector("span").textContent = `${hechas.length} de ${celdas} celdas ejecutadas`;
  fila.querySelector(".boton.fuerte").textContent = hechas.length < celdas ? "Continuar" : "Repasar";
}
