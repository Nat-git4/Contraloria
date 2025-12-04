/* Este script abre y cierra los años en un árbol */

/* *** NO se usa, fue reemplazado por openCloseHijos() dentro del script agregaBotonesNavegacion.js *** */

function openCloseYear(x) {
	var siguienteULTag = x.nextElementSibling;
	if ( siguienteULTag.style.display === "block" ) {
		/* Cierra el inmediato siguiente tag <ul> */
		siguienteULTag.style.display = "none";
	} else {
		/* Abre el inmediato siguiente tag <ul> */
		siguienteULTag.style.display = "block";
	}
}
