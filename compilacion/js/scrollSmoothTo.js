/* Esta función es llamada por los ítems del panel-indice */
/* Desplaza el documento a la bookmark asociada al ítem seleccionado */
/* Los estilos de los botones de panel-botones cambian en 2 monentos: */
/* - Cuando el ancho de la pantalla es mayor a 1580px, en cuyo caso se muestra el botón activo con un color diferente */
/* - Cuando el ancho de la pantalla es menor a 768px, en cuyo caso los botones se trasladan a una fila encima del documento, no a la izquierda */

/* Ya no es necesario cargar el documento en un panel modal, pues siempre está visible */

function scrollSmoothTo(elementName) {
	var y = window.matchMedia("(min-width: 1580px)"); /* Quiere decir que el viewport tiene un ancho mayor a 1580px */
	if ( !y.matches ) { /* Quiere decir que el ancho del viewport es menor a 1580px */
		closePanelLateralModal();
	}

	var element = document.getElementsByName(elementName)[0];
		element.scrollIntoView({
			block: 'start',
			behavior: 'smooth'
		});
}		
