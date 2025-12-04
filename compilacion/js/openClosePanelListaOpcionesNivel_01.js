/* Abre / cierra los páneles con listas de opciones nivel 1 */

function openClosePanelListaOpcionesNivel_01(x, event) {
	var panelListaOpcionesNivel_01 = x.querySelector(".panel-lista-opciones-nivel-01");
	var textoBotonVerMasOpcionNueva = x.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMasOpcionNueva = x.querySelector(".contenedor-ver-mas-opcion-nueva");
	if ( panelListaOpcionesNivel_01.style.display === "block" ) {
		/* Cierra el div con la class "panel-lista-opciones-nivel-01" */
		/* Cuando se cierra, el texto del botón debe cambiar a "Ver M&aacute;s" y el signo debe cambiar al signo más de color blanco */
		panelListaOpcionesNivel_01.style.display = "none";
		imagenBotonVerMasOpcionNueva.firstElementChild.src = "images/noun-add-18981-FFFFFF.svg";
		textoBotonVerMasOpcionNueva.innerHTML = "Ver M&aacute;s";
	} else {
		panelListaOpcionesNivel_01.style.display = "block";
		/* Abre el div con la class "panel-lista-opciones-nivel-01" */
		/* Cuando se abre, el texto del botón debe cambiar a "Ver Menos" y el signo debe cambiar al signo menos de color blanco */
		imagenBotonVerMasOpcionNueva.firstElementChild.src = "images/noun-minus-18952-FFFFFF.svg";
		textoBotonVerMasOpcionNueva.innerHTML = "Ver Menos";
	}
	event.stopPropagation();
}
