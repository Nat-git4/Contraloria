function loadDocumentosYear(url, ext) {
	var formSelectYear = document.formSelectYear;
	yearSeleccionado = formSelectYear.yearsList.options[formSelectYear.yearsList.selectedIndex].value;
	document.body.classList.add('busy-cursor');
	loadYear(url + "_" + yearSeleccionado + ext, showYear, offProgress);
}
