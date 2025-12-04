/* Abre / cierra los páneles con listas de opciones nivel 5 */

function openClosePanelListaOpcionesTablaContenido_Nivel_05(x, event) {
	var imagenOpcionNivel_04 = x.querySelector(".imagen-opcion-nivel-04");
	var panelListaOpciones = x.querySelector(".panel-lista-opciones-nivel-05");
	var textoBotonVerMasSeccionDocumentoNivel_04 = x.querySelector(".texto-ver-mas-seccion-documento-nivel-04");
	var imagenBotonVerMasSeccionDocumentoNivel_04 = x.querySelector(".contenedor-ver-mas-seccion-documento-nivel-04");
	if ( panelListaOpciones.style.display === "block" ) {
		/* Cierra el div con la class "panel-lista-opciones-nivel-05" */
		/* Cuando se cierra, el texto del botón debe cambiar a "VER M&Aacute;S" y el signo debe cambiar al signo más de color blanco */
		panelListaOpciones.style.display = "none";
		imagenOpcionNivel_04.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		if ( imagenBotonVerMasSeccionDocumentoNivel_04 !== null ) {
			imagenBotonVerMasSeccionDocumentoNivel_04.firstElementChild.src = "images/Plus Blanco.svg";
		}
		if ( textoBotonVerMasSeccionDocumentoNivel_04 !== null ) {
			textoBotonVerMasSeccionDocumentoNivel_04.innerHTML = "VER M&Aacute;S";
		}
	} else {
		panelListaOpciones.style.display = "block";
		imagenOpcionNivel_04.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		/* Abre el div con la class "panel-lista-opciones-nivel-05" */
		/* Cuando se abre, el texto del botón debe cambiar a "VER MENOS" y el signo debe cambiar al signo menos de color blanco */
		if ( imagenBotonVerMasSeccionDocumentoNivel_04 !== null ) {
			imagenBotonVerMasSeccionDocumentoNivel_04.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		}
		if ( textoBotonVerMasSeccionDocumentoNivel_04 !== null ) {
			textoBotonVerMasSeccionDocumentoNivel_04.innerHTML = "VER MENOS";
		}
	}
	event.stopPropagation();
}
