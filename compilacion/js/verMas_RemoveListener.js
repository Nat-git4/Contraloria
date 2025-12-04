/* Elimina los listeners a los div con la class opcion-nueva */
/* Llamado por la function showYear(xhttp), que hace parte del script loadYear.js */
/* loadYear.js es llamado por el script loadDocumentosYear.js en las páginas de cronologías en que los años no están integrados */

function verMasRemoveListener() {
	var opcionNueva = document.getElementsByClassName("opcion-nueva");
	var i;
	for (i = 0; i < opcionNueva.length; i++) {
		opcionNueva[i].removeEventListener("mouseover", verMasMouseOver);
		opcionNueva[i].removeEventListener("mouseout", verMasMouseOut);
	}
}
