/* Abre / cierra los páneles con listas de preguntas */

function openClosePanelListaPreguntas(x, event) {
	var panelListaOpcionesNivel_01 = x.parentElement.querySelector(".panel-lista-opciones-nivel-01");
	var textoBotonVerMasOpcionNueva = x.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMasOpcionNuevaStyle = x.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	if ( panelListaOpcionesNivel_01.style.display === "block" ) {
		/* Cierra el div con la class "panel-lista-opciones-nivel-01" */
		/* Cuando se cierra, el texto del botón debe cambiar a "Ver M&aacute;s" y el signo debe cambiar al signo más de color blanco */
		panelListaOpcionesNivel_01.style.display = "none";
		imagenBotonVerMasOpcionNuevaStyle.innerHTML = iconoMasHover;
		textoBotonVerMasOpcionNueva.innerHTML = "Abrir";
	} else {
		panelListaOpcionesNivel_01.style.display = "block";
		/* Abre el div con la class "panel-lista-opciones-nivel-01" */
		/* Cuando se abre, el texto del botón debe cambiar a "Ver Menos" y el signo debe cambiar al signo menos de color blanco */
		imagenBotonVerMasOpcionNuevaStyle.innerHTML = iconoMenosHover;
		textoBotonVerMasOpcionNueva.innerHTML = "Cerrar";
	}
	event.stopPropagation();
}
