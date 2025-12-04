/* Agrega listeners a los div con la class opcion-nueva */

function verMasMouseOverTipoDocumento() {
	let panelBotonVerMas = this.querySelector(".ver-mas-opcion-nueva"); /* this corresponde al div con la class "grid-contenedor-opcion-nueva" */
	let panelListaEntidades = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nueva" */
							    									 /* nextElementSibling queda apuntando al div con la class "panel-lista-entidades" */
	let textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	let imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	let imagenOpcionNueva = this.querySelector(".imagen-opcion-nueva");
	let imagenOpcionNuevaStyle = this.querySelector(".imagen-opcion-nueva-style");
	let idTipoDocumento = this.querySelector(".id-tipo-documento");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)"; 
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";

	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMasHover)";
	textoBotonVerMas.style.textDecoration = "underline";

	if ( panelListaEntidades == null ) {
		imagenBotonVerMasStyle.innerHTML = iconoMasHover;
	} else {
		/* Si el mouse está sobre el botón, es necesario revisar si el div con la class "panel-lista-entidades" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color blanco, si está abierto debe aparecer el signo menos de color blanco */
		if ( panelListaEntidades.style.display === "block" ) {
			imagenBotonVerMasStyle.innerHTML = iconoMenosHover;
			textoBotonVerMas.innerHTML = "Cerrar";
		} else {
			imagenBotonVerMasStyle.innerHTML = iconoMasHover;
			textoBotonVerMas.innerHTML = "Abrir";
		}
	}
	imagenBotonVerMasStyle.style.color = "var(--colorTextoBotonVerMasHover)";

	imagenOpcionNueva.style.backgroundColor = "var(--colorBackgroundImagenOpcionNuevaHover)";
	imagenOpcionNuevaStyle.innerHTML = iconoTiposDocumentosHover; 
	imagenOpcionNuevaStyle.style.color = "var(--colorImagenOpcionHover)";

	idTipoDocumento.style.color = "var(--colorTextoIdTipoDocumentoHover)"; 
}

function verMasMouseOutTipoDocumento() {
	let panelBotonVerMas = this.querySelector(".ver-mas-opcion-nueva");
	let panelListaEntidades = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nueva" */
																	 /* nextElementSibling queda apuntando al div con la class "panel-lista-entidades" */
	let textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	let imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	let imagenOpcionNueva = this.querySelector(".imagen-opcion-nueva");
	let imagenOpcionNuevaStyle = this.querySelector(".imagen-opcion-nueva-style");
	let idTipoDocumento = this.querySelector(".id-tipo-documento");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)"
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";

	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMas)"; 
	textoBotonVerMas.style.textDecoration = "none";

	if ( panelListaEntidades == null ) {
		imagenBotonVerMasStyle.innerHTML = iconoMas;
	} else {
		/* Si el mouse NO está sobre el botón, es necesario revisar si el div con la class "panel-lista-entidades" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color rojo, si está abierto debe aparecer el signo menos de color rojo */
		if ( panelListaEntidades.style.display === "block" ) {
			imagenBotonVerMasStyle.innerHTML = iconoMenos;
			textoBotonVerMas.innerHTML = "Cerrar";
		} else {
			imagenBotonVerMasStyle.innerHTML = iconoMas;
			textoBotonVerMas.innerHTML = "Abrir";
		}
	}
	imagenBotonVerMasStyle.style.color = "var(--colorTextoBotonVerMas)";

	imagenOpcionNueva.style.backgroundColor = "var(--colorBackgroundImagenOpcionNueva)";
	imagenOpcionNuevaStyle.innerHTML = iconoTiposDocumentos;
	imagenOpcionNuevaStyle.style.color = "var(--colorImagenOpcion)";

	idTipoDocumento.style.color = "var(--colorTextoIdTipoDocumento)"; 
}	

function verMasMouseOverEntidad() {
	let panelBotonVerMas = this.querySelector(".ver-mas-opcion-entidad");
	let textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-entidad");
	let imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-entidad-style");
	let imagenOpcionEntidad = this.querySelector(".imagen-opcion-entidad");
	let imagenOpcionEntidadStyle = this.querySelector(".imagen-opcion-entidad-style");
	let idEntidad = this.querySelector(".id-entidad");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)"; 
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";

	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMasHover)";
	textoBotonVerMas.style.textDecoration = "underline";
	
	imagenBotonVerMasStyle.innerHTML = iconoConsultarHover;
	imagenBotonVerMasStyle.style.color = "var(--colorTextoBotonVerMasHover)";
	
	imagenOpcionEntidad.style.backgroundColor = "var(--colorBackgroundImagenOpcionEntidadHover)";
	imagenOpcionEntidadStyle.innerHTML = iconoEntidadHover; 
	imagenOpcionEntidadStyle.style.color = "var(--colorImagenOpcionHover)";

	idEntidad.style.color = "var(--colorTextoIdEntidadHover)"; 
}

function verMasMouseOutEntidad() {
	let panelBotonVerMas = this.querySelector(".ver-mas-opcion-entidad");
	let textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-entidad");
	let imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-entidad-style");
	let imagenOpcionEntidad = this.querySelector(".imagen-opcion-entidad");
	let imagenOpcionEntidadStyle = this.querySelector(".imagen-opcion-entidad-style");
	let idEntidad = this.querySelector(".id-entidad");
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)"
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";

	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMas)"; 
	textoBotonVerMas.style.textDecoration = "none";
	
	imagenBotonVerMasStyle.innerHTML = iconoConsultar;
	imagenBotonVerMasStyle.style.color = "var(--colorTextoBotonVerMas)";
	
	imagenOpcionEntidad.style.backgroundColor = "var(--colorBackgroundImagenOpcionEntidad)";
	imagenOpcionEntidadStyle.innerHTML = iconoEntidad;
	imagenOpcionEntidadStyle.style.color = "var(--colorImagenOpcion)";

	idEntidad.style.color = "var(--colorTextoIdEntidad)"; 
}	

function verMasTipoDocumentoAddListener() {
	let gridContenedorOpcionNueva = document.getElementsByClassName("grid-contenedor-opcion-nueva");
	let opcionEntidad = document.getElementsByClassName("opcion-entidad");
	let i;
	for (i = 0; i < gridContenedorOpcionNueva.length; i++) {
		gridContenedorOpcionNueva[i].addEventListener("mouseover", verMasMouseOverTipoDocumento);
		gridContenedorOpcionNueva[i].addEventListener("mouseout", verMasMouseOutTipoDocumento);
	}
	for (i = 0; i < opcionEntidad.length; i++) {
		opcionEntidad[i].addEventListener("mouseover", verMasMouseOverEntidad);
		opcionEntidad[i].addEventListener("mouseout", verMasMouseOutEntidad);
	}
	
	/* let opcionNueva = document.getElementsByClassName("opcion-nueva"); */
	/* for (i = 0; i < opcionNueva.length; i++) { */
	/* 	openClosePanelListaEntidades(opcionNueva[i], event); */
	/* } */
}
