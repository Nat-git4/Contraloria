/* Si encuentra un panel abierto, lo cierra                               */
/* Cambia el estilo del botón correspondiente al panel que estaba abierto */
/* Abre el panel correspondiente al botón oprimido                        */

function botonSeleccionado(x) {
	var boton = x;
	var panelAuxiliar = document.getElementsByClassName("panel-auxiliar")[0];
	var panelToTest = panelAuxiliar.firstElementChild;
	
	/* Si encuentra un panel abierto, lo cierra y sale del while */
	/* Memoriza en numeroPanelAbierto el número del panel que estaba abierto */
	var numeroPanel = 0;
	var numeroPanelAbierto = -1;
	while ( panelToTest !== null ) { 
		if ( panelToTest.style.display === "block" ) {
			panelToTest.style.display = "none";
			numeroPanelAbierto = numeroPanel;
			break;
		} 
		panelToTest = panelToTest.nextElementSibling;
		numeroPanel++;
	} 
	
	/* Cambia el estilo del botón correspondiente al panel que estaba abierto */
	/* Cambia el estilo del botón seleccionado */
	/* En ambos casos únicamente cuando el ancho de la pantalla es mayor a 1200px */
	var panelBotones = document.getElementsByClassName("grid-contenedor-panel-botones")[0];
	var botonToTest = panelBotones.firstElementChild;
	var numeroBoton = 0;
	var y = window.matchMedia("(min-width: 768px)");
	var w = window.matchMedia("(min-width: 1200px)");
	if ( y.matches ) {
		while ( botonToTest !== null ) { 
			if ( numeroBoton == numeroPanelAbierto ) {
				botonToTest.style.backgroundColor = "var(--colorBackgroundBotonPanelBotonesVisor)";
				botonToTest.style.borderLeft = "1px solid var(--colorBordeBotonPanelBotonesVisor)";
				botonToTest.style.width = "120px";
				break;
			} 
			botonToTest = botonToTest.nextElementSibling;
			numeroBoton++;
		} 
		
		/* Si el panel auxiliar no está visible, no cambia el estilo del botón seleccionado */
		if ( w.matches ) {
			/* Cambia el estilo del botón seleccionado */
			/* Únicamente cuando el ancho es mayor a 1200px */
			boton.style.backgroundColor = "var(--colorBackgroundBotonPanelBotonesVisorActivado)";
			boton.style.borderLeft = "2px solid var(--colorBordeBotonPanelBotonesVisorActivado)";
			boton.style.width = "121px";
		}
	}
	
	/* Abre el panel correspondiente al botón oprimido */
	/* Primero determina el numero de botón oprimido */
	botonToTest = panelBotones.firstElementChild;
	numeroBoton = 0;
	while ( botonToTest !== null ) { 
		if ( botonToTest === boton ) {
			break;
		} 
		botonToTest = botonToTest.nextElementSibling;
		numeroBoton++;
	} 

	/* Abre el panel */
	numeroPanel = 0;
	var numeroPanelAAbrir = numeroBoton;
	panelToTest = panelAuxiliar.firstElementChild;
	while ( panelToTest !== null ) { 
		if ( numeroPanel == numeroPanelAAbrir ) {
			panelToTest.style.display = "block";
			break;
		}
		panelToTest = panelToTest.nextElementSibling;
		numeroPanel++;
	}
}

