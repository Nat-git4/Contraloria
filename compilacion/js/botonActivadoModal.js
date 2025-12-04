/* Botón activado modal realiza las siguientes tareas:                               */
/* - Ejecuta botonSeleccionado(x)                                                    */
/* - Muestra una ventana modal que ocupa toda la pantalla: panel-lateral-modal       */
/* - Asigna width 100% al contenedor en que se presenta el contenido correspondiente */
/*   a cada botón: contenedor-panel-lateral-modal                                    */
/* - Copia y pega el div correspondiente al contenido. Si el botón seleccionado fue  */
/*   el primero, copia el div con class panel-fondo-documento                        */
/* - Corta el div original                                                           */
/* - Agrega el título del panel: boton-cerrar-panel-modal                            */

/* botonActivado se diferencia en botonSeleccionado en que abre el panel-lateral-modal */

function botonActivadoModal(x) {
	/* x apunta al botón oprimido */ 
	/* Como los contenidos se copian del panel-auxiliar, es necesario cerrar el panel que */
	/* se encuentre abierto y abrir el panel correspondiente al botón oprimido            */
	/* También es necesario cambiar el estilo de los botones correspondientes a           */
	/* grid-contenedor-panel-botones, pues la vista modal de botones puede corresponder   */
	/* a un resize.                                                                       */
	/* No es necesario cambiar los estilos de los botones correspondientes a              */
	/* grid-contenedor-panel-botones-modales, pues estos no cambian de color al dar click */
	
	var botonesModales = document.getElementsByClassName("contenedor-boton-modal");
	/* El onclick está en el div con la class "contenedor-boton-modal", que depende de la class "boton-modal" */
	if ( x !== botonesModales[0] ) { /* Ejecuta si el botón oprimido no es "Documento" */
		
		/* Determina el número de botón oprimido en grid-contenedor-panel-botones-modales */
		var panelBotonesModales = document.getElementsByClassName("grid-contenedor-panel-botones-modales");
		var botonToTest = panelBotonesModales[0].firstElementChild; /* Queda apuntando al div con la class boton-modal */
		var numeroBotonModal = 0;
		while ( botonToTest !== null ) { 
			if ( botonToTest.firstElementChild === x ) { /* botonToTest.firstElementChild apunta al div con class contenedor-boton-modal */
				break;
			}
			botonToTest = botonToTest.nextElementSibling;
			numeroBotonModal++;
		} 
		
		/* Determina el botón equivalente en grid-contenedor-panel-botones */
		var numeroBoton = 0;
		var panelBotones = document.getElementsByClassName("grid-contenedor-panel-botones");
		var botonAActivar = panelBotones[0].firstElementChild;
		while ( botonAActivar !== null ) { 
			if ( numeroBoton == numeroBotonModal - 1 ) {
				break;
			}
			botonAActivar = botonAActivar.nextElementSibling;
			numeroBoton++;
		} 
		
		botonSeleccionado(botonAActivar);
		openPanelContenidoModal(x);
	} else {
		openPanelDocumentoModal();
	}
}

/* Set the width of panel-lateral-modal to 100% */
function openPanelContenidoModal(x) {
	var panelAuxiliar = document.getElementsByClassName("panel-auxiliar")[0];
	var panelContenidoModal = document.getElementsByClassName("panel-lateral-modal")[0];
	var contenidoPanelModal = document.getElementsByClassName("contenido-panel-lateral-modal")[0];
	var tituloBotonModal = x.querySelector(".titulo-boton-modal");
	var tituloBotonCerrar = document.getElementsByClassName("titulo-boton-cerrar")[0];

	/* Muestra el panel-lateral-modal */
	panelContenidoModal.style.display = "block";

	/* Asigna a panel-lateral-modal width = 100% */
	document.getElementsByClassName("contenedor-panel-lateral-modal")[0].style.width = "100%";

	/* Asigna el código html dentro de panel-auxiliar a contenido-panel-lateral-modal */
	while ( panelAuxiliar.children.length > 0 )
		contenidoPanelModal.appendChild(panelAuxiliar.children[0]);
	
	/* Asigna el título del div "titulo-boton-cerrar" */
	tituloBotonCerrar.innerHTML = tituloBotonModal.innerHTML;
}

/* Set the width of panel-lateral-modal to 0 */
function closePanelContenidoModal() {
	var panelAuxiliar = document.getElementsByClassName("panel-auxiliar")[0];
	var panelContenidoModal = document.getElementsByClassName("panel-lateral-modal")[0];
	var contenidoPanelModal = document.getElementsByClassName("contenido-panel-lateral-modal")[0];
	var tituloBotonCerrar = document.getElementsByClassName("titulo-boton-cerrar")[0];

	if ( tituloBotonCerrar.innerHTML !== "Documento" ) {
		/* Asigna el código html dentro de contenido-panel-lateral-modal a panel-auxiliar */
		while ( contenidoPanelModal.children.length > 0 )
			panelAuxiliar.appendChild(contenidoPanelModal.children[0]);
	} else {
		closePanelDocumentoModal();
	}
	
	/* Asigna a panel-lateral-modal width = 0 */
	document.getElementsByClassName("contenedor-panel-lateral-modal")[0].style.width = "0";
	
	/* Oculta el panel-lateral-modal */
	panelContenidoModal.style.display = "none";
}

function openPanelDocumentoModal() {
	var panelFondoDocumento = document.getElementsByClassName("panel-fondo-documento")[0];
	var panelContenidoModal = document.getElementsByClassName("panel-lateral-modal")[0];
	var contenidoPanelModal = document.getElementsByClassName("contenido-panel-lateral-modal")[0];
	var tituloBotonCerrar = document.getElementsByClassName("titulo-boton-cerrar")[0];

	/* Muestra el panel-lateral-modal */
	panelContenidoModal.style.display = "block";

	/* Asigna a panel-lateral-modal width = 100% */
	document.getElementsByClassName("contenedor-panel-lateral-modal")[0].style.width = "100%";

	/* Asigna el código html dentro de panel-auxiliar a contenido-panel-lateral-modal */
	while ( panelFondoDocumento.children.length > 0 )
		contenidoPanelModal.appendChild(panelFondoDocumento.children[0]);
	
	/* Asigna el título del div "titulo-boton-cerrar" */
	tituloBotonCerrar.innerHTML = "Documento";
}

/* Set the width of panel-lateral-modal to 0 */
function closePanelDocumentoModal() {
	var panelFondoDocumento = document.getElementsByClassName("panel-fondo-documento")[0];
	var contenidoPanelModal = document.getElementsByClassName("contenido-panel-lateral-modal")[0];

	/* Asigna el código html dentro de contenido-panel-lateral-modal a panel-fondo-documento */
	while ( contenidoPanelModal.children.length > 0 )
		panelFondoDocumento.appendChild(contenidoPanelModal.children[0]);	
}

