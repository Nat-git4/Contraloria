function gotoBookmarkSeleccionada() {
	var formSelectBookmark = document.getElementById("form-casilla-busqueda-articulo-visor");
	var bookmarkSeleccionada = formSelectBookmark.bookmarksList.options[formSelectBookmark.bookmarksList.selectedIndex].value;
	scrollSmoothTo(bookmarkSeleccionada);
}
