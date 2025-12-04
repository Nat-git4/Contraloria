
function loadDocumentosYear(fileName, ext, yearSeleccionado) {
	document.body.classList.add('busy-cursor');
	loadYear(fileName + "_" + yearSeleccionado + ext, showYear, offProgress);
}
