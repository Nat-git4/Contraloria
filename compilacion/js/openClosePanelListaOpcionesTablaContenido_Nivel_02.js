/* Abre / cierra los páneles con listas de opciones nivel 2 */

function openClosePanelListaOpcionesTablaContenido_Nivel_02(x, event) {
	var imagenOpcionNivel_01 = x.querySelector(".imagen-opcion-nivel-01");
	var panelListaOpcionesNivel_02 = x.querySelector(".panel-lista-opciones-nivel-02");
	var textoBotonVerMasSeccionDocumentoNivel_01 = x.querySelector(".texto-ver-mas-seccion-documento-nivel-01");
	var imagenBotonVerMasSeccionDocumentoNivel_01 = x.querySelector(".contenedor-ver-mas-seccion-documento-nivel-01");
	if ( panelListaOpcionesNivel_02.style.display === "block" ) {
		/* Cierra el div con la class "panel-lista-opciones-nivel-02" */
		/* Cuando se cierra, el texto del botón debe cambiar a "VER M&Aacute;S" y el signo debe cambiar al signo más de color blanco */
		panelListaOpcionesNivel_02.style.display = "none";
		imagenOpcionNivel_01.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		if ( imagenBotonVerMasSeccionDocumentoNivel_01 !== null ) {
			imagenBotonVerMasSeccionDocumentoNivel_01.firstElementChild.src = "images/Plus Blanco.svg";
		}
		if ( textoBotonVerMasSeccionDocumentoNivel_01 !== null ) {
			textoBotonVerMasSeccionDocumentoNivel_01.innerHTML = "VER M&Aacute;S";
		}
	} else {
		panelListaOpcionesNivel_02.style.display = "block";
		imagenOpcionNivel_01.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		/* Abre el div con la class "panel-lista-opciones-nivel-02" */
		/* Cuando se abre, el texto del botón debe cambiar a "VER MENOS" y el signo debe cambiar al signo menos de color blanco */
		if ( imagenBotonVerMasSeccionDocumentoNivel_01 !== null ) {
			imagenBotonVerMasSeccionDocumentoNivel_01.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		}
		if ( textoBotonVerMasSeccionDocumentoNivel_01 !== null ) {
			textoBotonVerMasSeccionDocumentoNivel_01.innerHTML = "VER MENOS";
		}
	}
	event.stopPropagation();
}
