const cantidadEstrellas = 120;

for (let i = 0; i < cantidadEstrellas; i++) {
  const estrella = document.createElement("div");
  estrella.classList.add("estrella");

  // posición aleatoria
  estrella.style.top = Math.random() * 100 + "vh";
  estrella.style.left = Math.random() * 100 + "vw";

  // tamaño aleatorio
  let size = Math.random() * 2 + 1;
  estrella.style.width = size + "px";
  estrella.style.height = size + "px";

  // animación diferente por estrella
  estrella.style.animationDuration = (Math.random() * 3 + 1) + "s";

  document.body.appendChild(estrella);
}