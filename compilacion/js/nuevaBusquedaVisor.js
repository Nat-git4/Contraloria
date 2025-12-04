function nuevaBusquedaVisor() {
	var inputCasillaBusquedaVisorField = document.getElementById("input-casilla-busqueda-visor-field");
	var panelResultadosVisor = document.getElementsByClassName("panel-resultados-visor");
	panelResultadosVisor[0].style.display = "none";
	inputCasillaBusquedaVisorField.value = "";
	inputCasillaBusquedaVisorField.focus();
}
