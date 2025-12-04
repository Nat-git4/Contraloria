function navegacionFunction() {
	/* Lee la fecha de corte, lee el menú contextual, prepara los botones de usabilidad */
	/* y asigna evento para cerrar el panel lateral modal 								*/

	var pathCorte   = "compilacion/data/";
	var fileName    = "corte";
	var fileDataExt = ".txt";
	var fileDataToLoad  = pathCorte.concat(fileName, fileDataExt);
	loadCorte(fileDataToLoad, showCorte);

	/* function loadMenuContextual(url, cFunction, callback), function includeMenuContextual(xhttp) y */ 
	/* function agregaEventosMenuContextual() están definidas en loadMenuContextual.js                */ 
	/* var fileToLoad  = "compilacion/menu_contextual_index.html"; */
	/* loadMenuContextual(fileToLoad, includeMenuContextual, agregaEventosMenuContextual); */
	/*                                                                 ^             */
	/*               agrega los eventos de opcion-menu y para abrir y cerrar el menú */
	
	var tipoPaginaEnviada = "index";
	usabilidad(tipoPaginaEnviada);
	
	/* Asigna el evento para cerrar el panelLateralModal */
	/* When the user clicks anywhere outside of the modal, close it */
	/* window.onclick = function(event) { */
	/*	if ( event.target == panelLateralMenuAux ) { */ /* panelLateralMenuAux definido en loadMenuContextual.js */
	/*		closeMenuContextual(); */ /* Definido en menuContextual.js, menuContextualIndex.js y menuContextualVisor.js */
	/*	} */
	/* } */
}
