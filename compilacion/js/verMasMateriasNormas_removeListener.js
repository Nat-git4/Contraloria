/* Elimina los listeners a los div con la class opcion-nueva */

function verMasMateriaRemoveListener() {
	var opcionNueva = document.getElementsByClassName("grid-contenedor-opcion-nueva");
	var opcionTipoDocumento = document.getElementsByClassName("grid-contenedor-opcion-tipo-documento");
	var opcionEntidad = document.getElementsByClassName("opcion-entidad");
	var i;
	for (i = 0; i < opcionNueva.length; i++) {
		opcionNueva[i].removeEventListener("mouseover", verMasMouseOver);
		opcionNueva[i].removeEventListener("mouseout", verMasMouseOut);
	}
	for (i = 0; i < opcionTipoDocumento.length; i++) {
		opcionTipoDocumento[i].removeEventListener("mouseover", verMasMouseOverTipoDocumento);
		opcionTipoDocumento[i].removeEventListener("mouseout", verMasMouseOutTipoDocumento);
	}
	for (i = 0; i < opcionEntidad.length; i++) {
		opcionEntidad[i].removeEventListener("mouseover", verMasMouseOverEntidad);
		opcionEntidad[i].removeEventListener("mouseout", verMasMouseOutEntidad);
	}
}
