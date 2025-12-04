function navegacionFunction() {
	/* Asigna los event listener de los botones especiales del visor */
	botonSUINMouseAddListener();
	/* botonAyudaMouseAddListener(); */
	/* botonImprimirMouseAddListener(); */
	botonDownloadMouseAddListener();

	var pathCorte      = "../data/";
	var fileName       = "corte";
	var fileDataExt    = ".txt";
	var fileDataToLoad = pathCorte.concat(fileName, fileDataExt);
	loadCorte(fileDataToLoad, showCorte);

	/* function loadMenuContextual(url, cFunction, callback), function includeMenuContextual(xhttp) y */ 
	/* function agregaEventosMenuContextual() están definidas en loadMenuContextual.js                */ 
	/* var fileToLoad = "../menu_contextual_visor.html"; */
	/* loadMenuContextual(fileToLoad, includeMenuContextual, agregaEventosMenuContextual); */
	/*                                                                 ^             */
	/*               agrega los eventos de opcion-menu y para abrir y cerrar el menú */
	
	var tipoPaginaEnviada = "visor";
	usabilidad(tipoPaginaEnviada);
	
	/* El evento para cerrar el panelLateralModal se asigna dentro de docFunction() */
	/* En index y en la navegación se asigna acá: navegacionFunctionIndex.js y  navegacionFunction.js */
	
}
