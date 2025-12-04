/* Agrega listeners a los div con la class opcion-nueva */

function verMasMouseOverOpcionNueva() {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-nueva"); /* this corresponde al div con la class "grid-contenedor-opcion-nueva" */
	var panelListaOpcionesNivel_01 = this.parentElement.nextElementSibling; 
	                                /* parentElement queda apuntando al div con la class "contenedor-opcion-nueva" */
							    	/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-01" */
	var textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	var imagenOpcionPreguntas = this.querySelector(".imagen-opcion-nueva");
	var imagenOpcionPreguntasStyle = this.querySelector(".imagen-opcion-nueva-style");
	var tituloOpcionNueva = this.querySelector(".titulo-opcion-nueva");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)"; 
	panelBotonVerMas.style.border = "none"; /* "1px solid var(--colorBordeBotonVerMasHover)" */
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";
	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMasHover)"; 
	if ( panelListaOpcionesNivel_01 == null ) {
		imagenBotonVerMasStyle.innerHTML = iconoMasHover;
	} else {
		/* Si el mouse está sobre el botón, es necesario revisar si el div con la class "panel-lista-opciones-nivel-01" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color blanco, si está abierto debe aparecer el signo menos de color blanco */
		if ( panelListaOpcionesNivel_01.style.display === "block" ) {
			imagenBotonVerMasStyle.innerHTML = iconoMenosHover;
			textoBotonVerMas.innerHTML = "Cerrar";
		} else {
			imagenBotonVerMasStyle.innerHTML = iconoMasHover;
			textoBotonVerMas.innerHTML = "Abrir";
		}
	}
	imagenOpcionPreguntas.style.backgroundColor = "var(--colorBackgroundImagenOpcionNuevaHover)";
	imagenOpcionPreguntasStyle.innerHTML = iconoPreguntaHover; /* Mantiene la misma imagen cuando el mouse está sobre el botón */
	tituloOpcionNueva.style.color = "var(--colorTextoTituloOpcionNuevaHover)"; /* Mantiene el mismo color cuando el mouse está sobre el botón */
}

function verMasMouseOutOpcionNueva() {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-nueva");
	var panelListaOpcionesNivel_01 = this.parentElement.nextElementSibling; 
	                                /* parentElement queda apuntando al div con la class "contenedor-opcion-nueva" */
									/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-01" */
	var textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	var imagenOpcionPreguntas = this.querySelector(".imagen-opcion-nueva");
	var imagenOpcionPreguntasStyle = this.querySelector(".imagen-opcion-nueva-style");
	var tituloOpcionNueva = this.querySelector(".titulo-opcion-nueva");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)"; 
	panelBotonVerMas.style.border = "none"; /* "1px solid var(--colorBordeBotonVerMas)" */
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";
	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMas)";
	if ( panelListaOpcionesNivel_01 == null ) {
		imagenBotonVerMasStyle.innerHTML = iconoMas;
	} else {
		/* Si el mouse NO está sobre el botón, es necesario revisar si el div con la class "panel-lista-opciones-nivel-01" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color rojo, si está abierto debe aparecer el signo menos de color rojo */
		if ( panelListaOpcionesNivel_01.style.display === "block" ) {
			imagenBotonVerMasStyle.innerHTML = iconoMenos;
			textoBotonVerMas.innerHTML = "Cerrar";
		} else {
			imagenBotonVerMasStyle.innerHTML = iconoMas;
			textoBotonVerMas.innerHTML = "Abrir";
		}
	}
	imagenOpcionPreguntas.style.backgroundColor = "var(--colorBackgroundImagenOpcionNueva)";
	imagenOpcionPreguntasStyle.innerHTML = iconoPregunta; /* Mantiene la misma imagen cuando el mouse NO está sobre el botón */
	tituloOpcionNueva.style.color = "var(--colorTextoTituloOpcionNueva)"; /* Mantiene el mismo color cuando el mouse NO está sobre el botón */
}	

function verMasMouseOverOpcionNivel_01() {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-nivel-01");
	var panelRespuesta = this.parentElement.nextElementSibling; 
	                     /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-01" */
						 /* nextElementSibling queda apuntando al div con la class "panel-respuesta" */
	var textoBotonVerMasOpcionNivel_01 = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nivel-01");
	var imagenBotonVerMasOpcionNivel_01Style = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nivel-01-style");
	var imagenOpcionNivel_01 = this.querySelector(".imagen-opcion-nivel-01");
	var imagenOpcionNivel_01Style = this.querySelector(".imagen-opcion-nivel-01-style");
	var idOpcion = this.querySelector(".id-opcion-nivel-01");
	var paginasWeb = this.querySelector(".paginas-web");
	var instrumentos = this.querySelector(".instrumentos");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)"; 
	panelBotonVerMas.style.border = "none"; /* "1px solid var(--colorBordeBotonVerMasHover)" */
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";
	textoBotonVerMasOpcionNivel_01.style.color = "var(--colorTextoBotonVerMasHover)";
	if ( panelRespuesta == null ) {
		imagenBotonVerMasOpcionNivel_01Style.innerHTML = iconoMasHover;
	} else {
		/* Si el mouse está sobre el botón, es necesario revisar si el div con la class "panel-lista-opciones-nivel-01" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color blanco, si está abierto debe aparecer el signo menos de color blanco */
		if ( panelRespuesta.style.display === "block" ) {
			imagenBotonVerMasOpcionNivel_01Style.innerHTML = iconoMenosHover;
		} else {
			imagenBotonVerMasOpcionNivel_01Style.innerHTML = iconoMasHover;
		}
	}
	imagenOpcionNivel_01.style.backgroundColor = "var(--colorBackgroundImagenOpcionesNivelesHover)";
	if ( paginasWeb !== null ) {
		imagenOpcionNivel_01Style.innerHTML = iconoWebPageHover;
	} else {
		if ( instrumentos !== null ) {
			imagenOpcionNivel_01Style.innerHTML = iconoInstrumentoHover;
		} else {
			imagenOpcionNivel_01Style.innerHTML = iconoPersonaHover;
		}
	}
	idOpcion.style.color = "var(--colorTextoIdOpcionNivel01Hover)"; /* Mantiene el mismo color cuando el mouse está sobre el botón */
}

function verMasMouseOutOpcionNivel_01() {
	var panelBotonVerMas = this.querySelector(".ver-mas-opcion-nivel-01");
	var panelRespuesta = this.parentElement.nextElementSibling; 
	                                /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-01" */
							    	/* nextElementSibling queda apuntando al div con la class "panel-respuesta" */
	var textoBotonVerMasOpcionNivel_01 = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nivel-01");
	var imagenBotonVerMasOpcionNivel_01Style = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nivel-01-style");
	var imagenOpcionNivel_01 = this.querySelector(".imagen-opcion-nivel-01");
	var imagenOpcionNivel_01Style = this.querySelector(".imagen-opcion-nivel-01-style");
	var idOpcion = this.querySelector(".id-opcion-nivel-01");
	var paginasWeb = this.querySelector(".paginas-web");
	var instrumentos = this.querySelector(".instrumentos");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)"; 
	panelBotonVerMas.style.border = "none"; /* "1px solid var(--colorBordeBotonVerMas)" */
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";
	textoBotonVerMasOpcionNivel_01.style.color = "var(--colorTextoBotonVerMas)";
	if ( panelRespuesta == null ) {
		imagenBotonVerMasOpcionNivel_01Style.innerHTML = iconoMas;
	} else {
		/* Si el mouse NO está sobre el botón, es necesario revisar si el div con la class "panelRespuesta" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color rojo, si está abierto debe aparecer el signo menos de color rojo */
		if ( panelRespuesta.style.display === "block" ) {
			imagenBotonVerMasOpcionNivel_01Style.innerHTML = iconoMenos;
		} else {
			imagenBotonVerMasOpcionNivel_01Style.innerHTML = iconoMas;
		}
	}
	imagenOpcionNivel_01.style.backgroundColor = "var(--colorBackgroundImagenOpcionesNiveles)";
	if ( paginasWeb !== null ) {
		imagenOpcionNivel_01Style.innerHTML = iconoWebPage;
	} else {
		if ( instrumentos !== null ) {
			imagenOpcionNivel_01Style.innerHTML = iconoInstrumento;
		} else {
			imagenOpcionNivel_01Style.innerHTML = iconoPersona;
		}
	}
	idOpcion.style.color = "var(--colorTextoIdOpcionNivel01)"; 
}	

function verMasCreditosAddListener() {
	var opcionNueva = document.getElementsByClassName("grid-contenedor-opcion-nueva");
	var opcionNivel_01 = document.getElementsByClassName("grid-contenedor-opcion-nivel-01");
	var panelRespuesta = document.getElementsByClassName("panel-respuesta");
	var i;
	for (i = 0; i < opcionNueva.length; i++) {
		opcionNueva[i].addEventListener("mouseover", verMasMouseOverOpcionNueva);
		opcionNueva[i].addEventListener("mouseout", verMasMouseOutOpcionNueva);
	}
	for (i = 0; i < opcionNivel_01.length; i++) {
		opcionNivel_01[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_01);
		opcionNivel_01[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_01);
	}
}
