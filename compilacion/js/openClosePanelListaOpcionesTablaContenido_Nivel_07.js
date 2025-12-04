/* Abre / cierra los páneles con listas de opciones nivel 7 */

function openClosePanelListaOpcionesTablaContenido_Nivel_07(x, event) {
	var imagenOpcionNivel_06 = x.querySelector(".imagen-opcion-nivel-06");
	var panelListaOpciones = x.querySelector(".panel-lista-opciones-nivel-07");
	var textoBotonVerMasSeccionDocumentoNivel_06 = x.querySelector(".texto-ver-mas-seccion-documento-nivel-06");
	var imagenBotonVerMasSeccionDocumentoNivel_06 = x.querySelector(".contenedor-ver-mas-seccion-documento-nivel-06");
	if ( panelListaOpciones.style.display === "block" ) {
		/* Cierra el div con la class "panel-lista-opciones-nivel-07" */
		/* Cuando se cierra, el texto del botón debe cambiar a "VER M&Aacute;S" y el signo debe cambiar al signo más de color blanco */
		panelListaOpciones.style.display = "none";
		imagenOpcionNivel_06.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		if ( imagenBotonVerMasSeccionDocumentoNivel_06 !== null ) {
			imagenBotonVerMasSeccionDocumentoNivel_06.firstElementChild.src = "images/Plus Blanco.svg";
		}
		if ( textoBotonVerMasSeccionDocumentoNivel_06 !== null ) {
			textoBotonVerMasSeccionDocumentoNivel_06.innerHTML = "VER M&Aacute;S";
		}
	} else {
		panelListaOpciones.style.display = "block";
		imagenOpcionNivel_06.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		/* Abre el div con la class "panel-lista-opciones-nivel-07" */
		/* Cuando se abre, el texto del botón debe cambiar a "VER MENOS" y el signo debe cambiar al signo menos de color blanco */
		if ( imagenBotonVerMasSeccionDocumentoNivel_06 !== null ) {
			imagenBotonVerMasSeccionDocumentoNivel_06.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		}
		if ( textoBotonVerMasSeccionDocumentoNivel_06 !== null ) {
			textoBotonVerMasSeccionDocumentoNivel_06.innerHTML = "VER MENOS";
		}
	}
	event.stopPropagation();
}
