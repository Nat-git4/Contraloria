/* botonActivado se diferencia de botonSeleccionado en que abre el panel-lateral-modal */

function botonActivado(x) {
	botonSeleccionado(x);
	var y = window.matchMedia("(max-width: 1200px)");
	
	if ( y.matches ) { 
		openPanelLateralModal();
	}
}

/* Set the width of the side navigation to 400px or 100% */
function openPanelLateralModal() {
	var panelBotones = document.getElementsByClassName("panel-botones")[0];
	var panelAuxiliar = document.getElementsByClassName("panel-auxiliar")[0];
	var panelLateralModal = document.getElementsByClassName("panel-lateral-modal")[0];
	var contenidoPanelLateralModal = document.getElementsByClassName("contenido-panel-lateral-modal")[0];

	/* No es necesario ocultar el panel-botones, pues el z-index del panel-lateral-modal es 3 y el de panel-botones es 2; */ 
	/* panelBotones.style.display = "none"; */
	
	/* Muestra el panel-lateral-modal */
	panelLateralModal.style.display = "block";

	/* Asigna a panel-lateral-modal width = 400px cuando el ancho de la pantalla es superior a 576px */
	var y = window.matchMedia("(min-width: 576px)"); 
	if ( y.matches ) {
		document.getElementsByClassName("contenedor-panel-lateral-modal")[0].style.width = "400px";
	} else {
		document.getElementsByClassName("contenedor-panel-lateral-modal")[0].style.width = "100%";
	}

	/* Asigna el código html dentro de panel-auxiliar a contenido-panel-lateral-modal */
	while ( panelAuxiliar.children.length > 0 )
		contenidoPanelLateralModal.appendChild(panelAuxiliar.children[0]);
}

/* Set the width of the side navigation to 0 */
function closePanelLateralModal() {
	var panelBotones = document.getElementsByClassName("panel-botones")[0];
	var panelAuxiliar = document.getElementsByClassName("panel-auxiliar")[0];
	var panelLateralModal = document.getElementsByClassName("panel-lateral-modal")[0];
	var contenidoPanelLateralModal = document.getElementsByClassName("contenido-panel-lateral-modal")[0];

	/* Asigna el código html dentro de contenido-panel-lateral-modal a panel-auxiliar */
	while ( contenidoPanelLateralModal.children.length > 0 )
		panelAuxiliar.appendChild(contenidoPanelLateralModal.children[0]);
	
	/* Asigna a panel-lateral-modal width = 0 */
	document.getElementsByClassName("contenedor-panel-lateral-modal")[0].style.width = "0";
	
	/* Oculta el panel-lateral-modal */
	panelLateralModal.style.display = "none";
	
	/* Vuelve a mostrar el panel-botones */ 
	/* No es necesario ocultar el panel-botones, pues el z-index del panel-lateral-modal es 3 y el de panel-botones es 2; */ 
	/* panelBotones.style.display = "block"; */
}



