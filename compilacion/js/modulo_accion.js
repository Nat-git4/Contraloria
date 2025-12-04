var caja = document.getElementById("caja");
var imagen = document.querySelector("#caja img");
var nuevaImagen = "ruta-a-la-nueva-imagen.jpg";

caja.addEventListener("mouseover", function() {
  imagen.src = nuevaImagen;
});
caja.addEventListener("mouseout", function() {
  imagen.src = "ruta-a-la-imagen-original.jpg";
});