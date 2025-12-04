
function gotoDocumentosYear(x) {
	flagIntegrado = document.getElementsByClassName("integrado");
	var fileName = location.pathname.split("/").slice(-1)[0]; /* El fileName de la página está en el último slice del path. split() devuelve un array */
	var ext = "." + fileName.split(".").slice(-1); /* La extension está en el último slice del fileName */
	fileName = fileName.replace(ext, ""); /* Aisla fieName de la extensión */
	var yearSeleccionado = "#" + x;
	if ( flagIntegrado.length == 0 ) { 
		loadDocumentosYear(fileName, ext, x);
	} else { /* Quiere decir que se trata de una página que integra los años en una sola página */
		window.location.hash = yearSeleccionado;
	}
}
