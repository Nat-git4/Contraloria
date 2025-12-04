/* Abre / cierra los páneles con listas de tipos documentos */

function openClosePanelListaTiposDocumentos(x) {
	var panelListaTiposDocumentos = x.querySelector(".panel-lista-tipos-documentos");
	var contenedorPanelListaTiposDocumentos = panelListaTiposDocumentos.querySelector(".contenedor-panel-lista-tipos-documentos");
	var listaTiposDocumentos = panelListaTiposDocumentos.querySelectorAll("div.opcion-tipo-documento");
	var textoBotonVerMas = x.querySelector(".texto-ver-mas-opcion-nueva");
	var imagenBotonVerMasStyle = x.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	var wasOpened = panelListaTiposDocumentos.querySelector(".was-opened");;
	if ( panelListaTiposDocumentos.style.display === "block" ) {
		
		/* Está abierto el div */
		
		/* Cierra el div con la class "panel-lista-tipos-documentos" */
		/* Cuando se cierra, el texto del botón debe cambiar a "Abrir" y el signo debe cambiar al signo más de color blanco */
		panelListaTiposDocumentos.style.display = "none";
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
		
		/* Está cerrado el div */
		
		panelListaTiposDocumentos.style.display = "block";
		/* Abre el div con la class "panel-lista-tipos-documentos" */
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

		if ( !wasOpened ) {
			var j;
			for (j = 0; j < listaTiposDocumentos.length; j++) {
				if ( listaTiposDocumentos[j].style.display === "block" ) {
					alert("Hola otra vez");
				} else {
					openClosePanelListaEntidades(listaTiposDocumentos[j], event);
				}
			}
			contenedorPanelListaTiposDocumentos.classList.add("was-opened");
		}
	}
}


window.addEventListener("resize", myFunctionResizeBotonListaTiposDocumentosMaterias);

function myFunctionResizeBotonListaTiposDocumentosMaterias() {
	var panelListaTiposDocumentos = document.getElementsByClassName("panel-lista-tipos-documentos");
	var imagenBotonVerMasStyle = document.getElementsByClassName("contenedor-ver-mas-opcion-nueva-style");
	var z = window.matchMedia("(min-width: 768px)");
	var i;
	for (i = 0; i < panelListaTiposDocumentos.length; i++) {
		if ( panelListaTiposDocumentos[i].style.display === "block" ) {
		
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
