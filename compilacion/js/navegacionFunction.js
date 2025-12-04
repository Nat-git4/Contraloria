function navegacionFunction() {
	/* Asigna los event listener de los botones especiales */
	/* botonAyudaManualMouseAddListener(); */
	/* botonAyudaMouseAddListener(); */

	var pathCorte   = "data/";
	var fileName    = "corte";
	var fileDataExt = ".txt";
	var fileDataToLoad  = pathCorte.concat(fileName, fileDataExt);
	loadCorte(fileDataToLoad, showCorte);

	/* var fileToLoad  = "menu_contextual.html"; */
	/* loadMenuContextual(fileToLoad, includeMenuContextual, agregaEventosMenuContextual); */
	/*                                                                 ^             */
	/*               agrega los eventos de opcion-menu y para abrir y cerrar el menú */
	
	
	var tipoPaginaEnviada = "navegacion";
	usabilidad(tipoPaginaEnviada);
	
	/* Asigna el evento para cerrar el panelLateralModal */
	/* When the user clicks anywhere outside of the modal, close it */
	/* window.onclick = function(event) {
	/* 	if ( event.target == panelLateralMenuAux ) { */ /* panelLateralMenuAux definido en loadMenuContextual.js */
	/*		closeMenuContextual(); */ /* Definido en menuContextual.js, menuContextualIndex.js y menuContextualVisor.js */
	/*	} */
	/* } */
	
	/* ShowMaterialIcons(); */
}

function ShowMaterialIcons() {
	let listadoMaterialIcons = document.getElementsByClassName("material-symbols-outlined");
	let i;
	for (i = 0; i < listadoMaterialIcons.length; i++) {
		listadoMaterialIcons[i].style.display = "inline-block";
	}
	
};
