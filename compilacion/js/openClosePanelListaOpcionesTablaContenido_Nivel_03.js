/* Abre / cierra los páneles con listas de opciones nivel 3 */

function openClosePanelListaOpcionesTablaContenido_Nivel_03(x, event) {
	var imagenOpcionNivel_02 = x.querySelector(".imagen-opcion-nivel-02");
	var panelListaOpcionesNivel_03 = x.querySelector(".panel-lista-opciones-nivel-03");
	var textoBotonVerMasSeccionDocumentoNivel_02 = x.querySelector(".texto-ver-mas-seccion-documento-nivel-02");
	var imagenBotonVerMasSeccionDocumentoNivel_02 = x.querySelector(".contenedor-ver-mas-seccion-documento-nivel-02");
	if ( panelListaOpcionesNivel_03.style.display === "block" ) {
		/* Cierra el div con la class "panel-lista-opciones-nivel-03" */
		/* Cuando se cierra, el texto del botón debe cambiar a "VER M&Aacute;S" y el signo debe cambiar al signo más de color blanco */
		panelListaOpcionesNivel_03.style.display = "none";
		imagenOpcionNivel_02.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		if ( imagenBotonVerMasSeccionDocumentoNivel_02 !== null ) {
			imagenBotonVerMasSeccionDocumentoNivel_02.firstElementChild.src = "images/Plus Blanco.svg";
		}
		if ( textoBotonVerMasSeccionDocumentoNivel_02 !== null ) {
			textoBotonVerMasSeccionDocumentoNivel_02.innerHTML = "VER M&Aacute;S";
		}
	} else {
		panelListaOpcionesNivel_03.style.display = "block";
		imagenOpcionNivel_02.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		/* Abre el div con la class "panel-lista-opciones-nivel-03" */
		/* Cuando se abre, el texto del botón debe cambiar a "VER MENOS" y el signo debe cambiar al signo menos de color blanco */
		if ( imagenBotonVerMasSeccionDocumentoNivel_02 !== null ) {
			imagenBotonVerMasSeccionDocumentoNivel_02.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		}
		if ( textoBotonVerMasSeccionDocumentoNivel_02 !== null ) {
			textoBotonVerMasSeccionDocumentoNivel_02.innerHTML = "VER MENOS";
		}
	}
	event.stopPropagation();
}
