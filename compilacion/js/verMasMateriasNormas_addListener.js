/* Agrega listeners a los div con la class opcion-nueva */

/* Los íconos están definidos en iconsDefinitions.js */

function verMasMouseOver() {
	let panelBotonVerMas = this.querySelector(".ver-mas-opcion-nueva"); /* this corresponde al div con la class "grid-contenedor-opcion-nueva" */
	let panelListaMaterias = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nueva" */
							    									/* nextElementSibling queda apuntando al div con la class "panel-lista-materias" */
	let textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	let imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	let imagenOpcionNueva = this.querySelector(".imagen-opcion-nueva");
	let imagenOpcionNuevaStyle = this.querySelector(".imagen-opcion-nueva-style");
	let idMateria = this.querySelector(".id-materia");
	
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)"; 
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";

	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMasHover)";
	textoBotonVerMas.style.textDecoration = "underline";

	if ( panelListaMaterias == null ) {
		imagenBotonVerMasStyle.innerHTML = iconoMasHover;
	} else {
		/* Si el mouse está sobre el botón, es necesario revisar si el div con la class "panel-lista-materias" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color blanco, si está abierto debe aparecer el signo menos de color blanco */
		if ( panelListaMaterias.style.display === "block" ) {
			imagenBotonVerMasStyle.innerHTML = iconoMenosHover;
			textoBotonVerMas.innerHTML = "Cerrar";
		} else {
			imagenBotonVerMasStyle.innerHTML = iconoMasHover;
			textoBotonVerMas.innerHTML = "Abrir";
		}
	}
	imagenBotonVerMasStyle.style.color = "var(--colorTextoBotonVerMasHover)";
	
	imagenOpcionNueva.style.backgroundColor = "var(--colorBackgroundImagenOpcionNuevaHover--esMateria)";
	imagenOpcionNuevaStyle.innerHTML = iconoMateriaHover; 
	imagenOpcionNuevaStyle.style.color = "var(--colorImagenOpcionHover--esMateria)";
	
	idMateria.style.color = "var(--colorTextoIdMateriaHover)"; /* Mantiene el mismo color cuando el mouse está sobre el botón */
}

function verMasMouseOut() {
	let panelBotonVerMas = this.querySelector(".ver-mas-opcion-nueva");
	let panelListaMaterias = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nueva" */
																	/* nextElementSibling queda apuntando al div con la class "panel-lista-materias" */
	let textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	let imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	let imagenOpcionNueva = this.querySelector(".imagen-opcion-nueva");
	let imagenOpcionNuevaStyle = this.querySelector(".imagen-opcion-nueva-style");
	let idMateria = this.querySelector(".id-materia");
	
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)";
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";

	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMas)"; 
	textoBotonVerMas.style.textDecoration = "none";

	if ( panelListaMaterias == null ) {
		imagenBotonVerMasStyle.innerHTML = iconoMas;
	} else {
		/* Si el mouse NO está sobre el botón, es necesario revisar si el div con la class "panel-lista-materias" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color blanco, si está abierto debe aparecer el signo menos de color blanco */
		if ( panelListaMaterias.style.display === "block" ) {
			imagenBotonVerMasStyle.innerHTML = iconoMenos;
			textoBotonVerMas.innerHTML = "Cerrar";
		} else {
			imagenBotonVerMasStyle.innerHTML = iconoMas;
			textoBotonVerMas.innerHTML = "Abrir";
		}
	}
	imagenBotonVerMasStyle.style.color = "var(--colorTextoBotonVerMas)";
	
	imagenOpcionNueva.style.backgroundColor = "var(--colorBackgroundImagenOpcionNueva--esMateria)";
	imagenOpcionNuevaStyle.innerHTML = iconoMateria; 
	imagenOpcionNuevaStyle.style.color = "var(--colorImagenOpcion--esMateria)";
	
	idMateria.style.color = "var(--colorTextoIdMateria)";
}	

function verMasMouseOverTipoDocumento() {
	let panelBotonVerMas = this.querySelector(".ver-mas-opcion-tipo-documento");
	let panelListaTiposDocumentos = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nueva" */
																	       /* nextElementSibling queda apuntando al div con la class "panel-lista-tipos-documentos" */
	let textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-tipo-documento");
	let imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-tipo-documento-style");
	let imagenOpcionTipoDocumento = this.querySelector(".imagen-opcion-tipo-documento");
	let imagenOpcionTipoDocumentoStyle = this.querySelector(".imagen-opcion-tipo-documento-style");
	let idTipoDocumento = this.querySelector(".id-tipo-documento");
	
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)"; 
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";

	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMasHover)";
	textoBotonVerMas.style.textDecoration = "underline";

	if ( panelListaTiposDocumentos == null ) {
		imagenBotonVerMasStyle.innerHTML = iconoMasHover;
	} else {
		/* Si el mouse está sobre el botón, es necesario revisar si el div con la class "panel-lista-tipos-documentos" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color blanco, si está abierto debe aparecer el signo menos de color blanco */
		if ( panelListaTiposDocumentos.style.display === "block" ) {
			imagenBotonVerMasStyle.innerHTML = iconoMenosHover;
			textoBotonVerMas.innerHTML = "Cerrar";
		} else {
			imagenBotonVerMasStyle.innerHTML = iconoMasHover;
			textoBotonVerMas.innerHTML = "Abrir";
		}
	}
	imagenBotonVerMasStyle.style.color = "var(--colorTextoBotonVerMasHover)";
	
	imagenOpcionTipoDocumento.style.backgroundColor = "var(--colorBackgroundImagenOpcionTipoDocumentoHover)";
	imagenOpcionTipoDocumentoStyle.innerHTML = iconoTiposDocumentosHover; 
	imagenOpcionTipoDocumentoStyle.style.color = "var(--colorImagenOpcionTipoDocumentoHover--esMateria)";

	idTipoDocumento.style.color = "var(--colorTextoIdTipoDocumentoHover--enMateria)"; 
}

function verMasMouseOutTipoDocumento() {
	let panelBotonVerMas = this.querySelector(".ver-mas-opcion-tipo-documento");
	let panelListaTiposDocumentos = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nueva" */
																	       /* nextElementSibling queda apuntando al div con la class "panel-lista-tipos-documentos" */
	let textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-tipo-documento");
	let imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-tipo-documento-style");
	let imagenOpcionTipoDocumento = this.querySelector(".imagen-opcion-tipo-documento");
	let imagenOpcionTipoDocumentoStyle = this.querySelector(".imagen-opcion-tipo-documento-style");
	let idTipoDocumento = this.querySelector(".id-tipo-documento");
	
	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)"
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";

	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMas)"; 
	textoBotonVerMas.style.textDecoration = "none";

	if ( panelListaTiposDocumentos == null ) {
		imagenBotonVerMasStyle.innerHTML = iconoMas;
	} else {
		/* Si el mouse NO está sobre el botón, es necesario revisar si el div con la class "panel-lista-tipos-documentos" está abierto o cerrado */
		/* Si está cerrado, debe aparecer el signo más de color rojo, si está abierto debe aparecer el signo menos de color rojo */
		if ( panelListaTiposDocumentos.style.display === "block" ) {
			imagenBotonVerMasStyle.innerHTML = iconoMenos;
			textoBotonVerMas.innerHTML = "Cerrar";
		} else {
			imagenBotonVerMasStyle.innerHTML = iconoMas;
			textoBotonVerMas.innerHTML = "Abrir";
		}
	}
	imagenBotonVerMasStyle.style.color = "var(--colorTextoBotonVerMas)";
	
	imagenOpcionTipoDocumento.style.backgroundColor = "var(--colorBackgroundImagenOpcionTipoDocumento)";
	imagenOpcionTipoDocumentoStyle.innerHTML = iconoTiposDocumentos; 
	imagenOpcionTipoDocumentoStyle.style.color = "var(--colorImagenOpcionTipoDocumento--esMateria)";
	
	idTipoDocumento.style.color = "var(--colorTextoIdTipoDocumento--enMateria)"; 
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
	
	imagenOpcionEntidad.style.backgroundColor = "var(--colorBackgroundImagenOpcionEntidadHover-esMateria)";
	imagenOpcionEntidadStyle.innerHTML = iconoEntidadHover; 
	imagenOpcionEntidadStyle.style.color = "var(--colorImagenOpcionEntidadHover--esMateria)";
	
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
	
	imagenOpcionEntidad.style.backgroundColor = "var(--colorBackgroundImagenOpcionEntidad-esMateria)";
	imagenOpcionEntidadStyle.innerHTML = iconoEntidad; 
	imagenOpcionEntidadStyle.style.color = "var(--colorImagenOpcionEntidad--esMateria)";
	
	idEntidad.style.color = "var(--colorTextoIdEntidad)";
}	

function verMasMateriaAddListener() {
	let opcionNueva = document.getElementsByClassName("grid-contenedor-opcion-nueva");
	let opcionTipoDocumento = document.getElementsByClassName("grid-contenedor-opcion-tipo-documento");
	let opcionEntidad = document.getElementsByClassName("opcion-entidad");
	let i;
	for (i = 0; i < opcionNueva.length; i++) {
		opcionNueva[i].addEventListener("mouseover", verMasMouseOver);
		opcionNueva[i].addEventListener("mouseout", verMasMouseOut);
	}
	for (i = 0; i < opcionTipoDocumento.length; i++) {
		opcionTipoDocumento[i].addEventListener("mouseover", verMasMouseOverTipoDocumento);
		opcionTipoDocumento[i].addEventListener("mouseout", verMasMouseOutTipoDocumento);
	}
	for (i = 0; i < opcionEntidad.length; i++) {
		opcionEntidad[i].addEventListener("mouseover", verMasMouseOverEntidad);
		opcionEntidad[i].addEventListener("mouseout", verMasMouseOutEntidad);
	}
}


function irArribaMouseOver() {
	let panelBotonIrArriba = this.querySelector(".ir-arriba-opcion-letra");
	let textoBotonIrArriba = panelBotonIrArriba.querySelector(".texto-ir-arriba-opcion-letra");
	let imagenBotonIrArribaStyle = panelBotonIrArriba.querySelector(".contenedor-ir-arriba-opcion-letra-style");
	let imagenLetra = this.querySelector(".imagen-opcion-letra");
	let imagenLetraStyle = this.querySelector(".imagen-opcion-letra-style");
	let tituloLetra = this.querySelector(".titulo-opcion-letra");
	panelBotonIrArriba.style.backgroundColor = "var(--colorBackgroundBotonIrArribaHover)";
	panelBotonIrArriba.style.border = "1px solid var(--colorBordeBotonIrArribaHover)";
	panelBotonIrArriba.style.WebkitTransition = "background-color 0.4s";
	panelBotonIrArriba.style.transition = "background-color 0.4s";

	textoBotonIrArriba.style.color = "var(--colorTextoBotonIrArribaHover)";
	textoBotonIrArriba.style.textDecoration = "underline";

	imagenBotonIrArribaStyle.innerHTML = iconoLetraIrArribaHover;
	imagenBotonIrArribaStyle.style.color = "var(--colorTextoBotonIrArribaHover)";

	imagenLetra.style.backgroundColor = "var(--colorBackgroundImagenOpcionLetraHover)";
	imagenLetraStyle.innerHTML = iconoLetraHover;
	imagenLetraStyle.style.color = "var(--colorImagenOpcionLetraHover)";

	tituloLetra.style.color = "var(--colorTextoTituloOpcionLetraHover)";
}

function irArribaMouseOut () {
	let panelBotonIrArriba = this.querySelector(".ir-arriba-opcion-letra");
	let textoBotonIrArriba = panelBotonIrArriba.querySelector(".texto-ir-arriba-opcion-letra");
	let imagenBotonIrArribaStyle = panelBotonIrArriba.querySelector(".contenedor-ir-arriba-opcion-letra-style");
	let imagenLetra = this.querySelector(".imagen-opcion-letra");
	let imagenLetraStyle = this.querySelector(".imagen-opcion-letra-style");
	let tituloLetra = this.querySelector(".titulo-opcion-letra");
	panelBotonIrArriba.style.backgroundColor = "var(--colorBackgroundBotonIrArriba)";
	panelBotonIrArriba.style.border = "1px solid var(--colorBordeBotonIrArriba)";
	panelBotonIrArriba.style.WebkitTransition = "background-color 0.4s";
	panelBotonIrArriba.style.transition = "background-color 0.4s";

	textoBotonIrArriba.style.color = "var(--colorTextoBotonIrArriba)";
	textoBotonIrArriba.style.textDecoration = "none";

	imagenBotonIrArribaStyle.innerHTML = iconoLetraIrArriba;
	imagenBotonIrArribaStyle.style.color = "var(--colorTextoBotonIrArriba)";

	imagenLetra.style.backgroundColor = "var(--colorBackgroundImagenOpcionLetra)";
	imagenLetraStyle.innerHTML = iconoLetra;
	imagenLetraStyle.style.color = "var(--colorImagenOpcionLetra)";

	tituloLetra.style.color = "var(--colorTextoTituloOpcionLetra)";
}	

function irArribaAddListener() { /* llamado por el script onLoadPaginaLetra.js */
	let opcionLetra = document.getElementsByClassName("contenedor-opcion-letra");
	let i;
	for (i = 0; i < opcionLetra.length; i++) {
		opcionLetra[i].addEventListener("mouseover", irArribaMouseOver);
		opcionLetra[i].addEventListener("mouseout", irArribaMouseOut);
	}
}
