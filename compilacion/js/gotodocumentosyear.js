function gotoDocumentosYear() {
	var formSelectYear = document.formSelectYear;
	yearSeleccionado = formSelectYear.yearsList.options[formSelectYear.yearsList.selectedIndex].value;
	window.location.hash = yearSeleccionado;
}
