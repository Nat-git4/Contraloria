/* Abre / cierra los páneles con listas de opciones nivel 6 */

function openClosePanelListaOpcionesTablaContenido_Nivel_06(x, event) {
	var imagenOpcionNivel_05 = x.querySelector(".imagen-opcion-nivel-05");
	var panelListaOpciones = x.querySelector(".panel-lista-opciones-nivel-06");
	var textoBotonVerMasSeccionDocumentoNivel_05 = x.querySelector(".texto-ver-mas-seccion-documento-nivel-05");
	var imagenBotonVerMasSeccionDocumentoNivel_05 = x.querySelector(".contenedor-ver-mas-seccion-documento-nivel-05");
	if ( panelListaOpciones.style.display === "block" ) {
		/* Cierra el div con la class "panel-lista-opciones-nivel-06" */
		/* Cuando se cierra, el texto del botón debe cambiar a "VER M&Aacute;S" y el signo debe cambiar al signo más de color blanco */
		panelListaOpciones.style.display = "none";
		imagenOpcionNivel_05.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		if ( imagenBotonVerMasSeccionDocumentoNivel_05 !== null ) {
			imagenBotonVerMasSeccionDocumentoNivel_05.firstElementChild.src = "images/Plus Blanco.svg";
		}
		if ( textoBotonVerMasSeccionDocumentoNivel_05 !== null ) {
			textoBotonVerMasSeccionDocumentoNivel_05.innerHTML = "VER M&Aacute;S";
		}
	} else {
		panelListaOpciones.style.display = "block";
		imagenOpcionNivel_05.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		/* Abre el div con la class "panel-lista-opciones-nivel-06" */
		/* Cuando se abre, el texto del botón debe cambiar a "VER MENOS" y el signo debe cambiar al signo menos de color blanco */
		if ( imagenBotonVerMasSeccionDocumentoNivel_05 !== null ) {
			imagenBotonVerMasSeccionDocumentoNivel_05.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		}
		if ( textoBotonVerMasSeccionDocumentoNivel_05 !== null ) {
			textoBotonVerMasSeccionDocumentoNivel_05.innerHTML = "VER MENOS";
		}
	}
	event.stopPropagation();
}
