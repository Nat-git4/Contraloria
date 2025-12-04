/* Abre / cierra los páneles con listas de boletines */

function openClosePanelListaBoletines(x, event) {
	var panelListaEntidades = x.querySelector(".panel-lista-boletines");
	var textoBotonVerMas = x.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBoton = x.querySelector(".contenedor-ver-mas-opcion-nueva");
	if ( panelListaEntidades.style.display === "block" ) {
		/* Cierra el div con la class "panel-lista-boletines" */
		/* Cuando se cierra, el texto del botón debe cambiar a "VER M&Aacute;S" y el signo debe cambiar al signo más de color blanco */
		panelListaEntidades.style.display = "none";
		imagenBoton.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		textoBotonVerMas.innerHTML = "Ver M&aacute;s";
	} else {
		panelListaEntidades.style.display = "block";
		/* Abre el div con la class "panel-lista-boletines" */
		/* Cuando se abre, el texto del botón debe cambiar a "VER MENOS" y el signo debe cambiar al signo menos de color blanco */
		imagenBoton.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		textoBotonVerMas.innerHTML = "Ver Menos";
	}
	event.stopPropagation();
}
