/* Agrega listeners a los div con la class opcion-nueva */

function verMasMouseOver() {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-nueva");
	var textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	var imagenDocumento = this.querySelector(".imagen-opcion-nueva");
	var imagenDocumentoStyle = this.querySelector(".imagen-opcion-nueva-style");
	var idDocumento = this.querySelector(".id-documento");
	var descripcionDocumento = this.querySelector(".descripcion-documento");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)";
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";

	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMasHover)";
	textoBotonVerMas.style.textDecoration = "none";

	imagenBotonVerMasStyle.innerHTML = iconoConsultarHover;
	imagenBotonVerMasStyle.style.color = "var(--colorTextoBotonVerMasHover)";
	
	imagenDocumento.style.backgroundColor = "var(--colorBackgroundImagenOpcionNuevaHover)";
	imagenDocumentoStyle.innerHTML = iconoDocumentoHover;
	imagenDocumentoStyle.style.color = "var(--colorImagenOpcionHover)";

	idDocumento.style.color = "var(--colorTextoIdDocumentoHover)";
	descripcionDocumento.style.color = "var(--colorTextoDescripcionDocumentoHover)";
}

function verMasMouseOut () {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-nueva");
	var textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	var imagenDocumento = this.querySelector(".imagen-opcion-nueva");
	var imagenDocumentoStyle = this.querySelector(".imagen-opcion-nueva-style");
	var idDocumento = this.querySelector(".id-documento");
	var descripcionDocumento = this.querySelector(".descripcion-documento");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)";
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";

	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMas)";
	textoBotonVerMas.style.textDecoration = "none";

	imagenBotonVerMasStyle.innerHTML = iconoConsultar;
	imagenBotonVerMasStyle.style.color = "var(--colorTextoBotonVerMas)";
	
	imagenDocumento.style.backgroundColor = "var(--colorBackgroundImagenOpcionNueva)";
	imagenDocumentoStyle.innerHTML = iconoDocumento;
	imagenDocumentoStyle.style.color = "var(--colorImagenOpcion)";

	idDocumento.style.color = "var(--colorTextoIdDocumento)";
	descripcionDocumento.style.color = "var(--colorTextoDescripcionDocumento)";
}	

function verMasAddListener() { /* llamado por el script onLoadPaginaYear.js */
	var opcionNueva = document.getElementsByClassName("opcion-nueva");
	var i;
	for (i = 0; i < opcionNueva.length; i++) {
		opcionNueva[i].addEventListener("mouseover", verMasMouseOver);
		opcionNueva[i].addEventListener("mouseout", verMasMouseOut);
	}
}


function irArribaMouseOver() {
	var panelBotonIrArriba = this.querySelector(".ir-arriba-opcion-year");
	var textoBotonIrArriba = panelBotonIrArriba.querySelector(".texto-ir-arriba-opcion-year");
	var imagenBotonIrArribaStyle = panelBotonIrArriba.querySelector(".contenedor-ir-arriba-opcion-year-style");
	var imagenYear = this.querySelector(".imagen-opcion-year");
	var imagenYearStyle = this.querySelector(".imagen-opcion-year-style");
	var tituloYear = this.querySelector(".titulo-opcion-year");
	panelBotonIrArriba.style.backgroundColor = "var(--colorBackgroundBotonIrArribaHover)";
	panelBotonIrArriba.style.border = "1px solid var(--colorBordeBotonIrArribaHover)";
	panelBotonIrArriba.style.WebkitTransition = "background-color 0.4s";
	panelBotonIrArriba.style.transition = "background-color 0.4s";

	textoBotonIrArriba.style.color = "var(--colorTextoBotonIrArribaHover)";
	textoBotonIrArriba.style.textDecoration = "none";

	imagenBotonIrArribaStyle.innerHTML = iconoYearIrArribaHover;
	imagenBotonIrArribaStyle.style.color = "var(--colorTextoBotonIrArribaHover)";

	imagenYear.style.backgroundColor = "var(--colorBackgroundImagenOpcionYearHover)";
	imagenYearStyle.innerHTML = iconoYearHover;
	imagenYearStyle.style.color = "var(--colorImagenOpcionYearHover)";

	tituloYear.style.color = "var(--colorTextoTituloOpcionYearHover)";
}

function irArribaMouseOut () {
	var panelBotonIrArriba = this.querySelector(".ir-arriba-opcion-year");
	var textoBotonIrArriba = panelBotonIrArriba.querySelector(".texto-ir-arriba-opcion-year");
	var imagenBotonIrArribaStyle = panelBotonIrArriba.querySelector(".contenedor-ir-arriba-opcion-year-style");
	var imagenYear = this.querySelector(".imagen-opcion-year");
	var imagenYearStyle = this.querySelector(".imagen-opcion-year-style");
	var tituloYear = this.querySelector(".titulo-opcion-year");
	panelBotonIrArriba.style.backgroundColor = "var(--colorBackgroundBotonIrArriba)";
	panelBotonIrArriba.style.border = "1px solid var(--colorBordeBotonIrArriba)";
	panelBotonIrArriba.style.WebkitTransition = "background-color 0.4s";
	panelBotonIrArriba.style.transition = "background-color 0.4s";

	textoBotonIrArriba.style.color = "var(--colorTextoBotonIrArriba)";
	textoBotonIrArriba.style.textDecoration = "none";

	imagenBotonIrArribaStyle.innerHTML = iconoYearIrArriba;
	imagenBotonIrArribaStyle.style.color = "var(--colorTextoBotonIrArriba)";

	imagenYear.style.backgroundColor = "var(--colorBackgroundImagenOpcionYear)";
	imagenYearStyle.innerHTML = iconoYear;
	imagenYearStyle.style.color = "var(--colorImagenOpcionYear)";

	tituloYear.style.color = "var(--colorTextoTituloOpcionYear)";
}	

function irArribaAddListener() { /* llamado por el script onLoadPaginaYear.js */
	var opcionYear = document.getElementsByClassName("contenedor-opcion-year");
	var i;
	for (i = 0; i < opcionYear.length; i++) {
		opcionYear[i].addEventListener("mouseover", irArribaMouseOver);
		opcionYear[i].addEventListener("mouseout", irArribaMouseOut);
	}
}
