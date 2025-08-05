// funcion que genera un color aleatorio
function colorAleatorio() {
  const letras = "0123456789ABCDEF";
  let color = "#";
  for (let i = 0; i < 6; i++) {
    color += letras[Math.floor(Math.random() * 16)];
  }
  return color;
}

const tarjetas = document.querySelectorAll(".flip-card");

// evento sucede con cada click
tarjetas.forEach((tarjeta) => {
  tarjeta.addEventListener("click", () => {
    const colorFondo = colorAleatorio();
    const colorTexto = colorAleatorio();
    const colorBorde = colorAleatorio();

    // cambia fondo de la tarjeta
    tarjeta.style.backgroundColor = colorFondo;

    // cambia el color de la letra 
    const titulo = tarjeta.querySelector(".flip-card-front h2");
    if (titulo) {
      titulo.style.color = colorTexto;
    }

    // cambia el borde de la tarjeta
    tarjeta.style.border = `3px solid ${colorBorde}`;
  });
});
