/* Abre / cierra los páneles con listas de boletines */

function openClosePanelListaBoletinesYearNovedades(x, event) {
	var panelListaBoletines = x.querySelector(".panel-lista-boletines");
	var textoBotonVerMas = x.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMasStyle = x.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	if ( panelListaBoletines.style.display === "block" ) {
		
		/* Está abierto el div, lo cierra */
		
		/* Cierra el div con la class "panel-lista-boletines" */
		/* Cuando se cierra, el texto del botón debe cambiar a "Ver más" y el signo debe cambiar al signo más de color blanco */
		panelListaBoletines.style.display = "none";
		imagenBotonVerMasStyle.innerHTML = iconoMasHover;
		textoBotonVerMas.innerHTML = "Abrir";
		var z = window.matchMedia("(min-width: 768px)");
		if ( z.matches ) {
			imagenBotonVerMasStyle.style.marginRight = "var(--margenRightMaterialIconAbrir)";
		} else {
			imagenBotonVerMasStyle.style.marginRight = "0";
		}
		imagenBotonVerMasStyle.style.fontSize = "var(--fontSizeMaterialIconNormal)";
	} else {
		
		/* Está cerrado el div, lo abre */
		
		panelListaBoletines.style.display = "block";
		/* Abre el div con la class "panel-lista-boletines" */
		/* Cuando se abre, el texto del botón debe cambiar a "Ver menos" y el signo debe cambiar al signo menos de color blanco */
		imagenBotonVerMasStyle.innerHTML = iconoMenosHover;
		textoBotonVerMas.innerHTML = "Cerrar"; /* 10px más ancho que "Abrir" */
		var z = window.matchMedia("(min-width: 768px)");
		if ( z.matches ) {
			imagenBotonVerMasStyle.style.marginRight = "var(--margenRightMaterialIconCerrar)";
		} else {
			imagenBotonVerMasStyle.style.marginRight = "0";
		}
		imagenBotonVerMasStyle.style.fontSize = "var(--fontSizeMaterialIconCerrar)";
	}
	event.stopPropagation();
}

window.addEventListener("resize", myFunctionResizeBotonListaBoletines);

function myFunctionResizeBotonListaBoletines() {
	var panelListaBoletines = document.getElementsByClassName("panel-lista-boletines");
	var imagenBotonVerMasStyle = document.getElementsByClassName("contenedor-ver-mas-opcion-nueva-style");
	var z = window.matchMedia("(min-width: 768px)");
	var i;
	for (i = 0; i < panelListaBoletines.length; i++) {
		if ( panelListaBoletines[i].style.display === "block" ) {
		
			/* Está abierto el div */
		
			if ( z.matches ) {
				imagenBotonVerMasStyle[i].style.width = "25%";
				imagenBotonVerMasStyle[i].style.marginRight = "var(--margenRightMaterialIconAbrir)";
			} else {
				imagenBotonVerMasStyle[i].style.width = "auto";
				imagenBotonVerMasStyle[i].style.marginRight = "0";
			}
		} else {
		
			/* Está cerrado el div */
		
			if ( z.matches ) {
				imagenBotonVerMasStyle[i].style.width = "25%";
				imagenBotonVerMasStyle[i].style.marginRight = "var(--margenRightMaterialIconCerrar)";
			} else {
				imagenBotonVerMasStyle[i].style.width = "auto";
				imagenBotonVerMasStyle[i].style.marginRight = "0";
			}
		}
	}
}
