function upDate(previewPic) {
  console.log("Evento disparado en:", previewPic.alt);
  const displayBox = document.getElementById("image");
  displayBox.style.backgroundImage = "url('" + previewPic.src + "')";
  displayBox.textContent = previewPic.alt;
}

function unDo() {
  const displayBox = document.getElementById("image");
  displayBox.style.backgroundImage = "url('')";
  displayBox.textContent = "Pasa el ratón o enfoca una imagen con el teclado para verla aquí.";
}

function setTabFocus() {
  console.log("La página cargó: agregando tabindex a las imágenes");
  const images = document.querySelectorAll(".preview");

  for (let i = 0; i < images.length; i++) {
    images[i].setAttribute("tabindex", i + 1);
  }
}