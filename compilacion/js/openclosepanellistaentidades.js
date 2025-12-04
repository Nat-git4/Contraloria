/* Abre / cierra los páneles con listas de entidades */

function openClosePanelListaEntidades(x, event) {
	var panelListaEntidades = x.querySelector(".panel-lista-entidades");
	var textoBotonVerMas = x.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMasStyle = x.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	if ( panelListaEntidades.style.display === "block" ) {
		
		/* Está abierto el div, lo cierra */
		
		/* Cierra el div con la class "panel-lista-entidades" */
		/* Cuando se cierra, el texto del botón debe cambiar a "Abrir" y el signo debe cambiar al signo más de color blanco */
		panelListaEntidades.style.display = "none";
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
		
		panelListaEntidades.style.display = "block";
		/* Abre el div con la class "panel-lista-entidades" */
		/* Cuando se abre, el texto del botón debe cambiar a "Cerrar" y el signo debe cambiar al signo menos de color blanco */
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

window.addEventListener("resize", myFunctionResizeBotonListaEntidades);

function myFunctionResizeBotonListaEntidades() {
	var panelListaEntidades = document.getElementsByClassName("panel-lista-entidades");
	var imagenBotonVerMasStyle = document.getElementsByClassName("contenedor-ver-mas-opcion-nueva-style");
	var z = window.matchMedia("(min-width: 768px)");
	var i;
	for (i = 0; i < panelListaEntidades.length; i++) {
		if ( panelListaEntidades[i].style.display === "block" ) {
		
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

function openClosePanelListaEntidadesNew(x, event) { 
	let el = x.querySelector(".panel-lista-entidades");
	if (el.style.display === 'none') {
        el.style.display = 'block'; 
    } else {
        el.style.display = 'none';
    }
}