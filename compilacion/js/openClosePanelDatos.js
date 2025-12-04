/* Abre / cierra los páneles con respuestas */

function openClosePanelRespuesta(x, event) {
	var panelRespuesta = x.parentElement.querySelector(".panel-respuesta");
	var textoBoton = x.querySelector(".texto-ver-mas-opcion-nivel-01");
	var imagenBotonStyle = x.querySelector(".contenedor-ver-mas-opcion-nivel-01-style");
	if ( panelRespuesta.style.display === "block" ) {
		/* Cierra el div con la class "panel-respuesta" */
		/* Cuando se cierra, el texto del botón debe cambiar a "Ver M&aacute;s" y el signo debe cambiar al signo más de color blanco */
		panelRespuesta.style.display = "none";
		imagenBotonStyle.innerHTML = iconoMasHover;
		textoBoton.innerHTML = "Abrir";
	} else {
		panelRespuesta.style.display = "block";
		/* Abre el div con la class "panel-respuesta" */
		/* Cuando se abre, el texto del botón se mantiene en "Ver Datos", el signo debe cambiar al signo menos de color blanco */
		imagenBotonStyle.innerHTML = iconoMenosHover;
		textoBoton.innerHTML = "Cerrar";
	}
	event.stopPropagation();
}
