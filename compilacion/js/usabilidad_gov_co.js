var tipoPagina;
var pathCompilacion             = "compilacion/";
var pathImages                  = "images/";
var pathImagesVisor             = "../images/";   

// When the user scrolls down 20px from the top of the document, show the button
window.onscroll = function() {scrollFunction()};

function scrollFunction() {
	let botonVolverArriba = document.getElementsByClassName("boton-volver-arriba-aux")[0];
	
	/* The difference between document.body and document.documentElement: */
	/*   document.body returns the <body> element                         */
	/*   document.documentElement returns the <html> element.             */
	/* https://www.w3schools.com/jsref/prop_document_documentelement.asp  */
	/* https://www.w3schools.com/JSREF/event_onscroll.asp                 */ 
	
	if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
		botonVolverArriba.style.display = "flex";
	} else {
		botonVolverArriba.style.display = "none";
	}
}

function verMasMouseOverBotonUsabilidad() { /* Asignada a la class correspondiente por function usabilidad(tipoPaginaRecibida), en este mismo archivo .js */
	let botonUsabilidad = this;
	let tagLI = this.parentElement;
	let imagenBoton = botonUsabilidad.firstElementChild;
	let textoBotonUsabilidad = botonUsabilidad.querySelector(".texto-boton-usabilidad-aux");
	let iconoToLoad;
	let iconoSeleccionado;
	let botonContraste = tagLI.querySelector(".boton-contraste");
	let botonReducirLetra = tagLI.querySelector(".boton-reducir-letra");
	let botonAumentarLetra = tagLI.querySelector(".boton-aumentar-letra");
	let botonRetornarValores = tagLI.querySelector(".boton-retornar-valores");
	let botonIrArriba = tagLI.querySelector(".boton-ir-arriba-usabilidad");
	let botonIrAbajo = tagLI.querySelector(".boton-ir-abajo-usabilidad");
	let botonInicioDocumento = tagLI.querySelector(".boton-inicio-documento");
	let botonFinDocumento = tagLI.querySelector(".boton-fin-documento");
	let botonCentroRelevo = tagLI.querySelector(".boton-centro-relevo");
	
	if ( botonContraste !== null ) {
		iconoSeleccionado = iconoContrasteHover
	} else
	if ( botonReducirLetra !== null ) {
		iconoSeleccionado = iconoReducirLetraHover
	} else
	if ( botonAumentarLetra !== null ) {
		iconoSeleccionado = iconoAumentarLetraHover
	} else
	if ( botonRetornarValores !== null ) {
		iconoSeleccionado = iconoRetornarValoresHover
	} else
	if ( botonIrArriba !== null ) {
		iconoSeleccionado = iconoIrArribaHover
	} else
	if ( botonIrAbajo !== null ) {
		iconoSeleccionado = iconoIrAbajoHover
	} else
	if ( botonInicioDocumento !== null ) {
		iconoSeleccionado = iconoInicioDocumentoHover
	} else
	if ( botonFinDocumento !== null ) {
		iconoSeleccionado = iconoFinDocumentoHover
	} else
	if ( botonCentroRelevo !== null ) {
		iconoSeleccionado = iconoCentroRelevoHover
	}
	
	if ( tipoPagina == "index" ) {
		iconoToLoad = pathCompilacion.concat(pathImages, iconoSeleccionado)
	} else
	if ( tipoPagina == "navegacion" ) {
		iconoToLoad = pathImages.concat(iconoSeleccionado)
	} else
	if ( tipoPagina == "visor" ) {
		iconoToLoad = pathImagesVisor.concat(iconoSeleccionado)
	};

	imagenBoton.src = iconoToLoad;

	/* textoBotonUsabilidad.style.display = "inline-block"; */
}

function verMasMouseOutBotonUsabilidad() { /* Asignada a la class correspondiente por function usabilidad(tipoPaginaRecibida), en este mismo archivo .js */
	let botonUsabilidad = this;
	let tagLI = this.parentElement;
	let imagenBoton = botonUsabilidad.firstElementChild;
	let textoBotonUsabilidad = botonUsabilidad.querySelector(".texto-boton-usabilidad-aux");
	let iconoToLoad;
	let iconoSeleccionado;
	let botonContraste = tagLI.querySelector(".boton-contraste");
	let botonReducirLetra = tagLI.querySelector(".boton-reducir-letra");
	let botonAumentarLetra = tagLI.querySelector(".boton-aumentar-letra");
	let botonRetornarValores = tagLI.querySelector(".boton-retornar-valores");
	let botonIrArriba = tagLI.querySelector(".boton-ir-arriba-usabilidad");
	let botonIrAbajo = tagLI.querySelector(".boton-ir-abajo-usabilidad");
	let botonInicioDocumento = tagLI.querySelector(".boton-inicio-documento");
	let botonFinDocumento = tagLI.querySelector(".boton-fin-documento");
	let botonCentroRelevo = tagLI.querySelector(".boton-centro-relevo");

	if ( botonContraste !== null ) {
		iconoSeleccionado = iconoContraste
	} else
	if ( botonReducirLetra !== null ) {
		iconoSeleccionado = iconoReducirLetra
	} else
	if ( botonAumentarLetra !== null ) {
		iconoSeleccionado = iconoAumentarLetra
	} else
	if ( botonRetornarValores !== null ) {
		iconoSeleccionado = iconoRetornarValores
	} else
	if ( botonIrArriba !== null ) {
		iconoSeleccionado = iconoIrArriba
	} else
	if ( botonIrAbajo !== null ) {
		iconoSeleccionado = iconoIrAbajo
	} else
	if ( botonInicioDocumento !== null ) {
		iconoSeleccionado = iconoInicioDocumento
	} else
	if ( botonFinDocumento !== null ) {
		iconoSeleccionado = iconoFinDocumento
	} else
	if ( botonCentroRelevo !== null ) {
		iconoSeleccionado = iconoCentroRelevo
	}
	
	if ( tipoPagina == "index" ) {
		iconoToLoad = pathCompilacion.concat(pathImages, iconoSeleccionado)
	} else
	if ( tipoPagina == "navegacion" ) {
		iconoToLoad = pathImages.concat(iconoSeleccionado)
	} else
	if ( tipoPagina == "visor" ) {
		iconoToLoad = pathImagesVisor.concat(iconoSeleccionado)
	};
	imagenBoton.src = iconoToLoad;

	/* textoBotonUsabilidad.style.display = "none"; */
}	

function usabilidad(tipoPaginaRecibida) { /* Es ejecutada por function navegacionFunction() */
	let botonUsabilidad = document.getElementsByClassName("boton-usabilidad-aux");
	let i;
	
	tipoPagina = tipoPaginaRecibida;
	
	for (i = 0; i < botonUsabilidad.length; i++) {
		botonUsabilidad[i].addEventListener("mouseover", verMasMouseOverBotonUsabilidad);
		botonUsabilidad[i].addEventListener("mouseout", verMasMouseOutBotonUsabilidad);
	}
	
}

function componentFromStr(numStr, percent) {
    let num = Math.max(0, parseInt(numStr, 10));
    return percent ?
        Math.floor(255 * Math.min(100, num) / 100) : Math.min(255, num);
}

function rgbToHex(rgb) {
	/* https://stackoverflow.com/questions/13070054/convert-rgb-strings-to-hex-in-javascript (13) */
	/* Demo: http://jsfiddle.net/5ryxx/1/                                                         */
	
    let rgbRegex = /^rgb\(\s*(-?\d+)(%?)\s*,\s*(-?\d+)(%?)\s*,\s*(-?\d+)(%?)\s*\)$/;
    let result, r, g, b, hex = "";
    if ( (result = rgbRegex.exec(rgb)) ) {
        r = componentFromStr(result[1], result[2]);
        g = componentFromStr(result[3], result[4]);
        b = componentFromStr(result[5], result[6]);
    
        hex = "0x" + (0x1000000 + (r << 16) + (g << 8) + b).toString(16).slice(1);
		hex = "#" + hex.slice(2); /* Recorta los 2 primeros caracteres */
    }
    return hex;
}

function contrast() {
	/* Ayuda: https://usefulangle.com/post/200/javascript-css-letiables                                     */
	/* let bg_color_val = getComputedStyle(document.documentElement).getPropertyValue('--bg-color');        */
	/*                                                                      ^                               */ 
	/* document.documentElement.style.setProperty('--bg-color', '#999999');                                 */
	/*                                     ^                                                                */ 
	
	/* Ayuda: https://stackoverflow.com/questions/17588801/document-body-style-backgroundcolor-is-undefined */
	/* document.body.style represents inline styles in the body, not the style given in the stylesheet.     */
	/*                                                            ^                                         */ 
	/* If you need to get current values, you need to use window.getComputedStyle()                         */
	/* bgColor = window.getComputedStyle(document.body, null).getPropertyValue('background-color');         */
	
	/* Para determinar el inverso de un color:																*/
	/* http://www.invertcolors.net/es/																		*/

	let i;
	let bodyPanel = document.getElementsByTagName("body")[0];
	let bodyPanelStyle = window.getComputedStyle(bodyPanel, null);
	let colorBackgroundGeneralOriginal = getComputedStyle(document.documentElement).getPropertyValue('--colorBlanco').trim(); /* Por alguna razón queda un espacio al inicio, que hay que quitar */
	
	let franjaHeader = document.getElementsByTagName("header")[0];
	let franjaContenido = document.getElementsByTagName("main")[0];
	let franjaFooter = document.getElementsByTagName("footer")[0];
	let menuUsabilidad = document.getElementsByClassName("menu-usabilidad-aux")[0];
	let botonVolverArriba = document.getElementsByClassName("boton-volver-arriba")[0];
	
	let boton = document.getElementsByClassName("boton-contraste")[0];
	let textoBoton = boton.querySelector(".texto-boton-usabilidad-aux")
	
	if ( rgbToHex(bodyPanelStyle.backgroundColor) === colorBackgroundGeneralOriginal ) {
		document.documentElement.style.setProperty('--colorBackgroundGeneral', 'var(--colorBlancoContrast)');
		document.documentElement.style.setProperty('--colorBackgroundFranjaFechas', 'var(--colorGrisMuyClaro)');
		document.documentElement.style.setProperty('--colorBackgroundPanelSelectorLetra', 'var(--colorBackgroundPanelSelectorLetraContrast)'); 
		document.documentElement.style.setProperty('--colorBackgroundPanelSelectorYear', 'var(--colorBackgroundPanelSelectorYearContrast)'); 
		document.documentElement.style.setProperty('--colorBackgroundBarraBotonGoBack', 'var(--colorBackgroundBarraBotonGoBackContrast)'); 
		document.documentElement.style.setProperty('--colorBackgroundFranjaBlancaInferior', 'var(--colorBackgroundFranjaBlancaInferiorContrast)'); 
		document.documentElement.style.setProperty('--colorBackgroundPanelBotones', 'var(--colorBackgroundPanelBotonesContrast)'); 

		franjaHeader.style.filter = "invert(100%)";
		franjaContenido.style.filter = "invert(100%)";
		franjaFooter.style.filter = "invert(100%)";
		menuUsabilidad.style.filter = "invert(100%)";
		botonVolverArriba.style.filter = "invert(100%)";
	} else {
		document.documentElement.style.setProperty('--colorBackgroundGeneral', 'var(--colorBlanco)');
		document.documentElement.style.setProperty('--colorBackgroundFranjaFechas', 'var(--colorBackgroundGeneral)'); 
		document.documentElement.style.setProperty('--colorBackgroundPanelSelectorLetra', 'var(--colorBackgroundGeneral)'); 
		document.documentElement.style.setProperty('--colorBackgroundPanelSelectorYear', 'var(--colorBackgroundGeneral)'); 
		document.documentElement.style.setProperty('--colorBackgroundBarraBotonGoBack', 'var(--colorBackgroundGeneral)'); 
		document.documentElement.style.setProperty('--colorBackgroundFranjaBlancaInferior', 'var(--colorBackgroundGeneral)'); 
		document.documentElement.style.setProperty('--colorBackgroundPanelBotones', 'var(--colorBackgroundGeneral)'); 

		franjaHeader.style.filter = "invert(0%)";
		franjaContenido.style.filter = "invert(0%)";
		franjaFooter.style.filter = "invert(0%)";
		menuUsabilidad.style.filter = "invert(0%)";
		botonVolverArriba.style.filter = "invert(0%)";
	}
	
	if ( textoBoton.innerHTML == "Contraste | Modo oscuro" ) {
		textoBoton.innerHTML = "Contraste | Modo claro"
	} else {
		textoBoton.innerHTML = "Contraste | Modo oscuro";
	}
}


function irArriba() {
	let botonVolverArriba = document.getElementsByClassName("boton-volver-arriba-aux")[0];

	window.scrollTo({ top: 0, behavior: 'smooth' });
	/*document.body.scrollTop = 0;
	document.documentElement.scrollTop = 0;*/
	
	/* http://www.java2s.com/example/javascript/dom-html-element/unfocusfocus-a-textbox.html */
	botonVolverArriba.disabled = true;
	botonVolverArriba.disabled = false;
}

function irAbajo() {
	let panelBody = document.getElementsByTagName("body")[0];
	window.scrollTo({ top: panelBody.scrollHeight, behavior: 'smooth' });
}

function inicioDocumento() {
	let panelDocumento = document.getElementsByClassName("panel-documento")[0];
	/* window.scrollTo({ top: panelDocumento.offsetTop, left: 0, behavior: 'smooth' }) */
	irArriba();
	panelDocumento.scrollLeft = 0;
	panelDocumento.scrollTop = 0;
}

function finDocumento() {
	let panelBody = document.getElementsByTagName("body")[0];
	let panelFondoDocumento = document.getElementsByClassName("panel-fondo-documento")[0];
	let bodyRect = panelBody.getBoundingClientRect(),
		elemRect = panelFondoDocumento.getBoundingClientRect(),
		offset   = elemRect.top - bodyRect.top;
	let contenedorFooter = document.getElementsByClassName("contenedor-footer")[0];
	let scrollBy = panelFondoDocumento.scrollHeight - offset - contenedorFooter.scrollHeight;
	window.scrollTo({ top: scrollBy, behavior: 'smooth' })
	let panelDocumento = document.getElementsByClassName("panel-documento")[0];
	panelDocumento.scrollLeft = 0;
	panelDocumento.scrollTop = panelDocumento.scrollHeight;
}

function increaseFontSize() {  
	let documento = document.getElementsByTagName("html")[0];
	let botonAumentarLetra = document.getElementsByClassName("boton-aumentar-letra")[0];
	let textoBotonAumentarLetra = botonAumentarLetra.querySelector(".texto-boton-usabilidad-aux")
	let botonReducirLetra = document.getElementsByClassName("boton-reducir-letra")[0];
	let textoBotonReducirLetra = botonReducirLetra.querySelector(".texto-boton-usabilidad-aux")

	let multiplicadorLetra = getComputedStyle(document.documentElement).getPropertyValue('--multiplicadorLetra').trim();
	if ( multiplicadorLetra < 2 ) {
	  document.documentElement.style.setProperty('--multiplicadorLetra', (window.getComputedStyle(document.documentElement).getPropertyValue('--multiplicadorLetra')*1.1));
	}
  
	multiplicadorLetra = getComputedStyle(document.documentElement).getPropertyValue('--multiplicadorLetra').trim(); /* Vuelve a leer el valor */
	let style = window.getComputedStyle(documento, null).getPropertyValue('font-size');
	let fontSize = parseFloat(style); 
	let newFontSize = parseFloat(fontSize * multiplicadorLetra).toFixed(0); 
	// now you have a proper float for the font size (yes, it can be a float, not just an integer)
	textoBotonAumentarLetra.innerHTML = "Aumentar letra <strong>(" + newFontSize + "px" + ")</strong>";
	textoBotonReducirLetra.innerHTML = "Reducir letra <strong>(" + newFontSize + "px" + ")</strong>";
}

function decreaseFontSize() {  
	let documento = document.getElementsByTagName("html")[0];
	let botonAumentarLetra = document.getElementsByClassName("boton-aumentar-letra")[0];
	let textoBotonAumentarLetra = botonAumentarLetra.querySelector(".texto-boton-usabilidad-aux")
	let botonReducirLetra = document.getElementsByClassName("boton-reducir-letra")[0];
	let textoBotonReducirLetra = botonReducirLetra.querySelector(".texto-boton-usabilidad-aux")

	let multiplicadorLetra = getComputedStyle(document.documentElement).getPropertyValue('--multiplicadorLetra').trim();
	if ( multiplicadorLetra > 1 ) {
	  document.documentElement.style.setProperty('--multiplicadorLetra', (window.getComputedStyle(document.documentElement).getPropertyValue('--multiplicadorLetra')*0.9));
	} else {
	  resetFontSize();
	}
  
	multiplicadorLetra = getComputedStyle(document.documentElement).getPropertyValue('--multiplicadorLetra').trim(); /* Vuelve a leer el valor */
	let style = window.getComputedStyle(documento, null).getPropertyValue('font-size');
	let fontSize = parseFloat(style); 
	let newFontSize = parseFloat(fontSize * multiplicadorLetra).toFixed(0); 
	// now you have a proper float for the font size (yes, it can be a float, not just an integer)
	textoBotonAumentarLetra.innerHTML = "Aumentar letra <strong>(" + newFontSize + "px" + ")</strong>";
	textoBotonReducirLetra.innerHTML = "Reducir letra <strong>(" + newFontSize + "px" + ")</strong>";
}

function resetFontSize() {  
  document.documentElement.style.setProperty('--multiplicadorLetra', 1 );
}