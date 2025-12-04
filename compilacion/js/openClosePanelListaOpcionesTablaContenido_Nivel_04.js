/* Abre / cierra los páneles con listas de opciones nivel 4 */

function openClosePanelListaOpcionesTablaContenido_Nivel_04(x, event) {
	var imagenOpcionNivel_03 = x.querySelector(".imagen-opcion-nivel-03");
	var panelListaOpciones = x.querySelector(".panel-lista-opciones-nivel-04");
	var textoBotonVerMasSeccionDocumentoNivel_03 = x.querySelector(".texto-ver-mas-seccion-documento-nivel-03");
	var imagenBotonVerMasSeccionDocumentoNivel_03 = x.querySelector(".contenedor-ver-mas-seccion-documento-nivel-03");
	if ( panelListaOpciones.style.display === "block" ) {
		/* Cierra el div con la class "panel-lista-opciones-nivel-04" */
		/* Cuando se cierra, el texto del botón debe cambiar a "VER M&Aacute;S" y el signo debe cambiar al signo más de color blanco */
		panelListaOpciones.style.display = "none";
		imagenOpcionNivel_03.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		if ( imagenBotonVerMasSeccionDocumentoNivel_03 !== null ) {
			imagenBotonVerMasSeccionDocumentoNivel_03.firstElementChild.src = "images/Plus Blanco.svg";
		}
		if ( textoBotonVerMasSeccionDocumentoNivel_03 !== null ) {
			textoBotonVerMasSeccionDocumentoNivel_03.innerHTML = "VER M&Aacute;S";
		}
	} else {
		panelListaOpciones.style.display = "block";
		imagenOpcionNivel_03.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		/* Abre el div con la class "panel-lista-opciones-nivel-04" */
		/* Cuando se abre, el texto del botón debe cambiar a "VER MENOS" y el signo debe cambiar al signo menos de color blanco */
		if ( imagenBotonVerMasSeccionDocumentoNivel_03 !== null ) {
			imagenBotonVerMasSeccionDocumentoNivel_03.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		}
		if ( textoBotonVerMasSeccionDocumentoNivel_03 !== null ) {
			textoBotonVerMasSeccionDocumentoNivel_03.innerHTML = "VER MENOS";
		}
	}
	event.stopPropagation();
}
