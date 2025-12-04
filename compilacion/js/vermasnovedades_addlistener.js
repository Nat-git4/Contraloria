/* Agrega listeners a los div con la class opcion-nueva */

function verMasMouseOverNovedadesYear() {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-nueva"); /* this corresponde al div con la class "grid-contenedor-opcion-nueva" */
	var panelListaEntidades = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nueva" */
							    									 /* nextElementSibling queda apuntando al div con la class "panel-lista-boletines" */
	var textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMas = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva");
	var imagenOpcion = this.querySelector(".imagen-opcion-nueva");
	var tituloOpcionNueva = this.querySelector(".titulo-opcion-nueva");
	panelBotonVerMas.style.backgroundColor = "var(--colorFondoBotonVerMasHover)"; 
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)"; 
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";
	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMasHover)";
	if ( panelListaEntidades == null ) {
		imagenBotonVerMas.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	} else {
		/* Si el mouse está sobre el botón, es necesario revisar si el div con la class "panel-lista-boletines" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color blanco, si está abierto debe aparecer el signo menos de color blanco */
		if ( panelListaEntidades.style.display === "block" ) {
			imagenBotonVerMas.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
			textoBotonVerMas.innerHTML = "Ver Menos";
		} else {
			imagenBotonVerMas.firstElementChild.src = "images/noun_add_18981_blanco.svg";
			textoBotonVerMas.innerHTML = "Ver M&aacute;s";
		}
	}
	imagenOpcion.firstElementChild.src = "images/noun_year_247259_azul.svg";  /* Mantiene la misma imagen cuando el mouse está sobre el botón */
	tituloOpcionNueva.style.color = "var(--colorTextoBotonTipoDocumentoHover)"; 
}

function verMasMouseOutNovedadesYear() {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-nueva");
	var panelListaEntidades = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nueva" */
																	 /* nextElementSibling queda apuntando al div con la class "panel-lista-boletines" */
	var textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMas = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva");
	var imagenOpcion = this.querySelector(".imagen-opcion-nueva");
	var tituloOpcionNueva = this.querySelector(".titulo-opcion-nueva");
	panelBotonVerMas.style.backgroundColor = "var(--colorFondoBotonVerMas)"
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)"; 
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";
	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMas)"; 
	if ( panelListaEntidades == null ) {
		imagenBotonVerMas.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	} else {
		/* Si el mouse NO está sobre el botón, es necesario revisar si el div con la class "panel-lista-boletines" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color rojo, si está abierto debe aparecer el signo menos de color rojo */
		if ( panelListaEntidades.style.display === "block" ) {
			imagenBotonVerMas.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
			textoBotonVerMas.innerHTML = "Ver Menos";
		} else {
			imagenBotonVerMas.firstElementChild.src = "images/noun_add_18981_blanco.svg";
			textoBotonVerMas.innerHTML = "Ver M&aacute;s";
		}
	}
	imagenOpcion.firstElementChild.src = "images/noun_year_247259_azul.svg";  /* Mantiene la misma imagen cuando el mouse NO está sobre el botón */
	tituloOpcionNueva.style.color = "var(--colorTextoBotonTipoDocumento)"; 
}	

function verMasMouseOverBoletin() {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-boletin");
	var textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-boletin");
	var imagenBotonVerMas = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-boletin");
	var imagenOpcion = this.querySelector(".imagen-opcion-boletin");
	var idEntidad = this.querySelector(".id-boletin");
	panelBotonVerMas.style.backgroundColor = "var(--colorFondoBotonVerMasHover)"; 
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)"; 
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";
	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMasHover)";
	imagenBotonVerMas.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	imagenOpcion.firstElementChild.src = "images/noun_Bulletin Board_3441738_azul.svg"; 
	idEntidad.style.color = "var(--colorTextoBotonEntidadHover)"; 
}

function verMasMouseOutBoletin() {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-boletin");
	var textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-boletin");
	var imagenBotonVerMas = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-boletin");
	var imagenOpcion = this.querySelector(".imagen-opcion-boletin");
	var idEntidad = this.querySelector(".id-boletin");
	panelBotonVerMas.style.backgroundColor = "var(--colorFondoBotonVerMas)"
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)"; 
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";
	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMas)"; 
	imagenBotonVerMas.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	imagenOpcion.firstElementChild.src = "images/noun_Bulletin Board_3441738_azul.svg";
	idEntidad.style.color = "var(--colorTextoBotonEntidad)"; 
}	

function verMasNovedadesAddListener() {
	var opcionNueva = document.getElementsByClassName("grid-contenedor-opcion-nueva");
	var opcionBoletin = document.getElementsByClassName("opcion-boletin");
	var i;
	for (i = 0; i < opcionNueva.length; i++) {
		opcionNueva[i].addEventListener("mouseover", verMasMouseOverNovedadesYear);
		opcionNueva[i].addEventListener("mouseout", verMasMouseOutNovedadesYear);
	}
	for (i = 0; i < opcionBoletin.length; i++) {
		opcionBoletin[i].addEventListener("mouseover", verMasMouseOverBoletin);
		opcionBoletin[i].addEventListener("mouseout", verMasMouseOutBoletin);
	}
}
