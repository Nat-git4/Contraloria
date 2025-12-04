/* Agrega listeners a los div con las class opcion-nueva y opcion-boletin */

function verMasMouseOverYearNovedades() {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-nueva"); /* this corresponde al div con la class "grid-contenedor-opcion-nueva" */
	var panelListaBoletines = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nueva" */
							    									 /* nextElementSibling queda apuntando al div con la class "panel-lista-boletines" */
	var textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	var imagenOpcionNueva = this.querySelector(".imagen-opcion-nueva");
	var imagenOpcionNuevaStyle = this.querySelector(".imagen-opcion-year-style");
	var idYearNovedades = this.querySelector(".id-year-novedades");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)"; 
	panelBotonVerMas.style.border = "none"; /* "1px solid var(--colorBordeBotonVerMasHover)" */ 
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";
	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMasHover)";
	if ( panelListaBoletines == null ) {
		imagenBotonVerMasStyle.innerHTML = iconoMasHover;
	} else {
		/* Si el mouse está sobre el botón, es necesario revisar si el div con la class "panel-lista-boletines" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color blanco, si está abierto debe aparecer el signo menos de color blanco */
		if ( panelListaBoletines.style.display === "block" ) {
			imagenBotonVerMasStyle.innerHTML = iconoMenosHover;
			textoBotonVerMas.innerHTML = "Cerrar";
		} else {
			imagenBotonVerMasStyle.innerHTML = iconoMasHover;
			textoBotonVerMas.innerHTML = "Abrir";
		}
	}
	imagenOpcionNueva.style.backgroundColor = "var(--colorBackgroundImagenOpcionNuevaHover)";
	imagenOpcionNuevaStyle.innerHTML = iconoYearHover; 
	idYearNovedades.style.color = "var(--colorTextoIdYearNovedadesHover)"; 
}

function verMasMouseOutYearNovedades() {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-nueva");
	var panelListaBoletines = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nueva" */
																	 /* nextElementSibling queda apuntando al div con la class "panel-lista-boletines" */
	var textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	var imagenOpcionNueva = this.querySelector(".imagen-opcion-nueva");
	var imagenOpcionNuevaStyle = this.querySelector(".imagen-opcion-year-style");
	var idYearNovedades = this.querySelector(".id-year-novedades");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)"
	panelBotonVerMas.style.border = "none"; /* "1px solid var(--colorBordeBotonVerMas)" */ 
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";
	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMas)"; 
	if ( panelListaBoletines == null ) {
		imagenBotonVerMasStyle.innerHTML = iconoMas;
	} else {
		/* Si el mouse NO está sobre el botón, es necesario revisar si el div con la class "panel-lista-boletines" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color rojo, si está abierto debe aparecer el signo menos de color rojo */
		if ( panelListaBoletines.style.display === "block" ) {
			imagenBotonVerMasStyle.innerHTML = iconoMenos;
			textoBotonVerMas.innerHTML = "Cerrar";
		} else {
			imagenBotonVerMasStyle.innerHTML = iconoMas;
			textoBotonVerMas.innerHTML = "Abrir";
		}
	}
	imagenOpcionNueva.style.backgroundColor = "var(--colorBackgroundImagenOpcionNueva)";
	imagenOpcionNuevaStyle.innerHTML = iconoYear;
	idYearNovedades.style.color = "var(--colorTextoIdYearNovedades)"; 
}	

function verMasMouseOverBoletin() {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-boletin");
	var textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-boletin");
	var imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-boletin-style");
	var imagenOpcionBoletin = this.querySelector(".imagen-opcion-boletin");
	var imagenOpcionBoletinStyle = this.querySelector(".imagen-opcion-boletin-style");
	var idBoletin = this.querySelector(".id-boletin");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)"; 
	panelBotonVerMas.style.border = "none";  /* "1px solid var(--colorBordeBotonVerMasHover)" */
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";
	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMasHover)";
	imagenBotonVerMasStyle.innerHTML = iconoConsultarHover;
	imagenOpcionBoletin.style.backgroundColor = "var(--colorBackgroundImagenOpcionBoletinHover)";
	imagenOpcionBoletinStyle.innerHTML = iconoBoletinHover; 
	idBoletin.style.color = "var(--colorTextoIdBoletinHover)"; 
}

function verMasMouseOutBoletin() {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-boletin");
	var textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-boletin");
	var imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-boletin-style");
	var imagenOpcionBoletin = this.querySelector(".imagen-opcion-boletin");
	var imagenOpcionBoletinStyle = this.querySelector(".imagen-opcion-boletin-style");
	var idBoletin = this.querySelector(".id-boletin");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)"
	panelBotonVerMas.style.border = "none";  /* "1px solid var(--colorBordeBotonVerMas)" */
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";
	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMas)"; 
	imagenBotonVerMasStyle.innerHTML = iconoConsultar;
	imagenOpcionBoletin.style.backgroundColor = "var(--colorBackgroundImagenOpcionBoletin)";
	imagenOpcionBoletinStyle.innerHTML = iconoBoletin;
	idBoletin.style.color = "var(--colorTextoIdBoletin)"; 
}	

function verMasYearNovedadesAddListener() {
	var gridContenedorOpcionNueva = document.getElementsByClassName("grid-contenedor-opcion-nueva");
	var opcionBoletin = document.getElementsByClassName("opcion-boletin");
	var i;
	for (i = 0; i < gridContenedorOpcionNueva.length; i++) {
		gridContenedorOpcionNueva[i].addEventListener("mouseover", verMasMouseOverYearNovedades);
		gridContenedorOpcionNueva[i].addEventListener("mouseout", verMasMouseOutYearNovedades);
	}
	for (i = 0; i < opcionBoletin.length; i++) {
		opcionBoletin[i].addEventListener("mouseover", verMasMouseOverBoletin);
		opcionBoletin[i].addEventListener("mouseout", verMasMouseOutBoletin);
	}
	
	var opcionNueva = document.getElementsByClassName("opcion-nueva");
	for (i = 0; i < opcionNueva.length; i++) {
		openClosePanelListaBoletinesYearNovedades(opcionNueva[i], event);
	}
}
