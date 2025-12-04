/* Abre / cierra los páneles con listas de entidades */

function openClosePanelListaEntidadesOpcionNueva(x, event) {
	var panelListaEntidades = x.querySelector(".panel-lista-entidades");
	var textoBotonVerMas = x.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMas = x.querySelector(".contenedor-ver-mas-opcion-nueva");
	if ( panelListaEntidades.style.display === "block" ) {
		/* Cierra el div con la class "panel-lista-entidades" */
		/* Cuando se cierra, el texto del botón debe cambiar a "Ver más" y el signo debe cambiar al signo más de color blanco */
		panelListaEntidades.style.display = "none";
		imagenBotonVerMas.firstElementChild.src = "images/noun-add-18981-0A719A.svg";
		textoBotonVerMas.innerHTML = "Ver M&aacute;s";
	} else {
		panelListaEntidades.style.display = "block";
		/* Abre el div con la class "panel-lista-entidades" */
		/* Cuando se abre, el texto del botón debe cambiar a "Ver menos" y el signo debe cambiar al signo menos de color blanco */
		imagenBotonVerMas.firstElementChild.src = "images/noun-minus-18952-0A719A.svg";
		textoBotonVerMas.innerHTML = "Ver Menos";
	}
	event.stopPropagation();
}
