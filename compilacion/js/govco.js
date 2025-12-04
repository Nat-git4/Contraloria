document.addEventListener("keyup", detectTabKey);

function detectTabKey(e) {
    if (e.keyCode == 9) {
      if (document.getElementById("btn-contraste-herramienta-govco").classList.contains("active-menu-lateral-herramientas-govco")) {
        document.getElementById("btn-contraste-herramienta-govco").classList.toggle("active-menu-lateral-herramientas-govco");}
        if (document.getElementById("btn-aumentar-fontsize-texto-herramienta-govco").classList.contains("active-menu-lateral-herramientas-govco")) {
          document.getElementById("btn-aumentar-fontsize-texto-herramienta-govco").classList.toggle("active-menu-lateral-herramientas-govco");}
          if (document.getElementById("btn-disminuir-fontsize-texto-herramienta-govco").classList.contains("active-menu-lateral-herramientas-govco")) {
            document.getElementById("btn-disminuir-fontsize-texto-herramienta-govco").classList.toggle("active-menu-lateral-herramientas-govco");}
    }
}

function ejecutarContraste() {

	var BtnContraste = document.getElementById("btn-contraste-herramienta-govco");
	var BtnejecutarAumentarFontSizeTexto = document.getElementById("btn-aumentar-fontsize-texto-herramienta-govco");
	var BtnejecutarDisminuirFontSizeTexto = document.getElementById("btn-disminuir-fontsize-texto-herramienta-govco");

	if (!BtnContraste.classList.contains("active-menu-lateral-herramientas-govco")) {
	   BtnContraste.classList.toggle("active-menu-lateral-herramientas-govco");
       document.getElementById("titleaumentar").style.display="";
       document.getElementById("titledisminuir").style.display="";
       document.getElementById("titlecontraste").style.display="none";
    }
    if (BtnejecutarDisminuirFontSizeTexto.classList.contains("active-menu-lateral-herramientas-govco")) {
	   BtnejecutarDisminuirFontSizeTexto.classList.remove("active-menu-lateral-herramientas-govco");
    }
    if (BtnejecutarAumentarFontSizeTexto.classList.contains("active-menu-lateral-herramientas-govco")) {
	   BtnejecutarAumentarFontSizeTexto.classList.remove("active-menu-lateral-herramientas-govco");
    }
	// En este espacio se agregan las clases por ID de los Contenedores que se quieran contrastar
	// Inicio contenedores a contrastar... 
	
	// Ejemplo para entender el codigo y el apartado de oscuridad en el css
	var elementos = document.querySelectorAll('.franja-menu-institucional');

	for (var i = 0; i < elementos.length; i++) {
	  var elemento = elementos[i];

	  if (elemento.classList.contains('estilos-modo-oscuro-govco-franja-menu-institucional')) {
	     elemento.classList.remove('estilos-modo-oscuro-govco-franja-menu-institucional');
		 elemento.classList.add('estilos-modo-claro-govco-franja-menu-institucional');
	  } else {
		 elemento.classList.remove('estilos-modo-claro-govco-franja-menu-institucional');
		 elemento.classList.add('estilos-modo-oscuro-govco-franja-menu-institucional');
	  }
	}

  // Fin contenedores a contrastar...
}

function ejecutarDisminuirFontSize(OperadorFontSizeTextos) {

	var BtnContraste = document.getElementById("btn-contraste-herramienta-govco");
	var BtnejecutarAumentarFontSizeTexto = document.getElementById("btn-aumentar-fontsize-texto-herramienta-govco");
	var BtnejecutarDisminuirFontSizeTexto = document.getElementById("btn-disminuir-fontsize-texto-herramienta-govco");

    if (!BtnejecutarDisminuirFontSizeTexto.classList.contains("active-menu-lateral-herramientas-govco")) {
	   BtnejecutarDisminuirFontSizeTexto.classList.toggle("active-menu-lateral-herramientas-govco");
       document.getElementById("titleaumentar").style.display="";
       document.getElementById("titledisminuir").style.display="none";
       document.getElementById("titlecontraste").style.display="";
    }
    if (BtnejecutarAumentarFontSizeTexto.classList.contains("active-menu-lateral-herramientas-govco")) {
	   BtnejecutarAumentarFontSizeTexto.classList.remove("active-menu-lateral-herramientas-govco");
    }
    if (BtnContraste.classList.contains("active-menu-lateral-herramientas-govco")) {
	   BtnContraste.classList.remove("active-menu-lateral-herramientas-govco");
    }
	
	// Agegé un querySelectorAll para todos los tipos de texto que podemos tener, igual si vamos a usar
	// otros solo es agregarlo (aunque creo que no va a ser el caso) y ya con esto aumentamos los pixeles
	// o los disminuimos.
	var ElementosTexto = document.body.querySelectorAll("p, h1, h2, h3, h4, h5, h6, span, a, em, strong");

	for (let element of ElementosTexto) {
	  const total = tamanioElemento(element);
	  const ConfiguracionFontSize = (OperadorFontSizeTextos === 'aumentar' ? (total + 1) : (total - 1)) + 'px';
	  element.style.fontSize = ConfiguracionFontSize;
	}

}

function ejecutarAumentarFontSize(OperadorFontSizeTextos) {

	var BtnContraste = document.getElementById("btn-contraste-herramienta-govco");
	var BtnejecutarAumentarFontSizeTexto = document.getElementById("btn-aumentar-fontsize-texto-herramienta-govco");
	var BtnejecutarDisminuirFontSizeTexto = document.getElementById("btn-disminuir-fontsize-texto-herramienta-govco");

	if (!BtnejecutarAumentarFontSizeTexto.classList.contains("active-menu-lateral-herramientas-govco")) {
       BtnejecutarAumentarFontSizeTexto.classList.toggle("active-menu-lateral-herramientas-govco");
       document.getElementById("titleaumentar").style.display="none";
       document.getElementById("titledisminuir").style.display="";
       document.getElementById("titlecontraste").style.display="";
	}
    if (BtnejecutarDisminuirFontSizeTexto.classList.contains("active-menu-lateral-herramientas-govco")) {
		BtnejecutarDisminuirFontSizeTexto.classList.remove("active-menu-lateral-herramientas-govco");
    }
    if (BtnContraste.classList.contains("active-menu-lateral-herramientas-govco")) {
		BtnContraste.classList.remove("active-menu-lateral-herramientas-govco");
    }
	
	// Agegé un querySelectorAll para todos los tipos de texto que podemos tener, igual si vamos a usar
	// otros solo es agregarlo (aunque creo que no va a ser el caso) y ya con esto aumentamos los pixeles
	// o los disminuimos.
	var ElementosTexto = document.body.querySelectorAll("p, h1, h2, h3, h4, h5, h6, span, a, em, strong");

	for (let element of ElementosTexto) {
	  const total = tamanioElemento(element);
	  const ConfiguracionFontSize = (OperadorFontSizeTextos === 'aumentar' ? (total + 1) : (total - 1)) + 'px';
	  element.style.fontSize = ConfiguracionFontSize;
	
	}

}

function tamanioElemento(element) {
	const tamanioParrafo = window.getComputedStyle(element, null).getPropertyValue('font-size');
	return parseFloat(tamanioParrafo);
}

const BtnVolverArribaEnElHTML = document.getElementById("identificador-btn-volver-arriba-herramienta-govco")
	BtnVolverArribaEnElHTML.addEventListener('click', () => {
		window.scrollTo(0, 0)
	})

window.onscroll = () => {
	add_BtnVolverArribaEnElHTML()
}

const add_BtnVolverArribaEnElHTML = () => {
  if (window.scrollY < 200) {
	BtnVolverArribaEnElHTML.classList.remove("btn-volver-arriba-herramienta-govco-on")
  } else {
	BtnVolverArribaEnElHTML.classList.add("btn-volver-arriba-herramienta-govco-on")
  }
}
