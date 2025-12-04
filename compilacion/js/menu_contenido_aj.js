let tipodepagina;

function ajustarEnlaces() {
  // Obtener todos los elementos <a> dentro del div con la clase "panel-lateral-menu"
  const enlaces = document.querySelectorAll('.panel-lateral-menu a');

  // Iterar sobre cada enlace
  enlaces.forEach(enlace => {
    const hrefActual = enlace.href;

    // Verificar si el enlace está en compilacion/docs/
    if (hrefActual.includes('compilacion/docs/')) {
      enlace.href = hrefActual.replace('/docs/', '/');
    } else if (hrefActual.includes('compilacion/')) {
      // No hacer nada (el href ya está en compilacion)
    }
  });

    const currentURL = window.location.href;

    // Verificar si el enlace está en compilacion/docs/
    if (currentURL.includes('compilacion/docs/')) {
	  tipodepagina = "visor";
    } else if (currentURL.includes('compilacion/')) {
      // No hacer nada (el href ya está en compilacion)
    } else {
      tipodepagina = "index";
    }

}
ajustarEnlaces();

/* Abre el menÃº contextual */

function openMenuContextual() {
	var panelMenuContextual = document.getElementsByClassName("panel-lateral-menu")[0];
	panelMenuContextual.style.display = "block";
}

function closeMenuContextual() {
	var panelMenuContextual = document.getElementsByClassName("panel-lateral-menu")[0];
	panelMenuContextual.style.display = "none";
}

/* Agrega listeners a los div con la class opcion-nueva */

function verMasMouseOverOpcionMenu() {
	var contenedorOpcionMenu = this.querySelector(".contenedor-opcion-menu");
	var imagenOpcionMenu = contenedorOpcionMenu.querySelector(".imagen-opcion-menu");
	contenedorOpcionMenu.style.WebkitTransition = "background-color 0.4s";
	contenedorOpcionMenu.style.transition = "background-color 0.4s";
	  
    if ( tipodepagina == "visor" ) {
		imagenOpcionMenu.firstElementChild.src = "../images/noun-folder-6621-FFFFFF.svg";
	} else if ( tipodepagina == "index" ) {
		imagenOpcionMenu.firstElementChild.src = "compilacion/images/noun-folder-6621-FFFFFF.svg";
    } else {	
		imagenOpcionMenu.firstElementChild.src = "images/noun-folder-6621-FFFFFF.svg";
	}
}

function verMasMouseOutOpcionMenu() {
	var contenedorOpcionMenu = this.querySelector(".contenedor-opcion-menu");
	var imagenOpcionMenu = contenedorOpcionMenu.querySelector(".imagen-opcion-menu");
	contenedorOpcionMenu.style.WebkitTransition = "background-color 0.4s";
	contenedorOpcionMenu.style.transition = "background-color 0.4s";
    if ( tipodepagina == "visor" ) {
		imagenOpcionMenu.firstElementChild.src = "../images/noun_Folder_6621_gris_claro.svg";
	} else if ( tipodepagina == "index" ) {
		imagenOpcionMenu.firstElementChild.src = "compilacion/images/noun_Folder_6621_gris_claro.svg";
    } else {	
		imagenOpcionMenu.firstElementChild.src = "images/noun_Folder_6621_gris_claro.svg";
	}
}	

var opcionesMenu = document.getElementsByClassName("opcion-menu");
var i;
for (i = 0; i < opcionesMenu.length; i++) {
	opcionesMenu[i].addEventListener("mouseover", verMasMouseOverOpcionMenu);
	opcionesMenu[i].addEventListener("mouseout", verMasMouseOutOpcionMenu);
}
