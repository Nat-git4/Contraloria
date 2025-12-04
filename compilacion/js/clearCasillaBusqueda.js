/* function doesFileExist() está en el script openNewURLInTheSameWindow.js */

function clearCasillaBusqueda() {
	let inputBox = document.getElementById('input-casilla-busqueda-field-en-header');
	let textToFind = inputBox.value.trim();
	if ( textToFind.length !== 0 ) {
		inputBox.value = "";
		inputBox.focus();
		
		botonClearTextoRemoveListener(inicializaBotonClearTexto);
	}
}


function inicializaBotonClearTexto() {
	let botonClearTexto = document.getElementsByClassName("boton-clear-texto-en-header")[0];
	botonClearTexto.style.color = "var(--colorTextoBotonClearTexto--enInputBoxHidden)";
	botonClearTexto.style.cursor = "default";
	botonClearTexto.title = "";
}

function changeInput() {
	let inputBox = document.getElementById('input-casilla-busqueda-field-en-header');
	let textToFind = inputBox.value.trim();
	let botonClearTexto = document.getElementsByClassName("boton-clear-texto-en-header")[0];
	if ( textToFind.length !== 0 ) {
		botonClearTexto.style.color = "var(--colorTextoBotonClearTexto--enInputBox)";
		botonClearTexto.style.cursor = "pointer";
		botonClearTexto.title = "Clic para borrar el texto";
		
		botonClearTextoAddListener();
	} 
	else {
		botonClearTextoRemoveListener(inicializaBotonClearTexto);
	}
}

function botonClearTextoMouseOver() {
	let botonClearTexto = document.getElementsByClassName("boton-clear-texto-en-header")[0];
	botonClearTexto.style.color = "var(--colorTextoBotonClearTexto--enInputBoxHover)";
}

function botonClearTextoMouseOut () {
	let botonClearTexto = document.getElementsByClassName("boton-clear-texto-en-header")[0];
	botonClearTexto.style.color = "var(--colorTextoBotonClearTexto--enInputBox)";
}	

function botonClearTextoAddListener() {
	let botonClearTexto = document.getElementsByClassName("boton-clear-texto-en-header")[0];
	botonClearTexto.addEventListener("mouseover", botonClearTextoMouseOver);
	botonClearTexto.addEventListener("mouseout", botonClearTextoMouseOut);
}

function botonClearTextoRemoveListener(callBackFunction) {
	let botonClearTexto = document.getElementsByClassName("boton-clear-texto-en-header")[0];
	botonClearTexto.removeEventListener("mouseover", botonClearTextoMouseOver);
	botonClearTexto.removeEventListener("mouseout", botonClearTextoMouseOut);
	
	callBackFunction();
}

function sendFormCasillaBusqueda(tipoPaginaRecibida) {
	let pathCompilacion;
	let inputBox = document.getElementById('input-casilla-busqueda-field-en-header');
	let textToFind = inputBox.value.trim();
	let tipoPagina = tipoPaginaRecibida;
	let target_type = "_blank";
	const buscadorURL = "herramientas_busqueda.html";
	if ( textToFind.length !== 0 ) {
		if ( tipoPagina == "index" ) {
			pathCompilacion = "compilacion/"
		} else
		if ( tipoPagina == "navegacion" ) {
			pathCompilacion = ""
		} else
		if ( tipoPagina == "visor" ) {
			pathCompilacion = "../"
		};

		let targetURL = pathCompilacion + buscadorURL + "?q=" + textToFind;
		if ( doesFileExist(pathCompilacion + buscadorURL) ) { /* Definida en openNewURLInTheSameWindow.js */
			let a = document.createElement('a');
			a.href = targetURL;
			a.target = target_type;
			document.body.classList.add('busy-cursor');
			fireClickEvent(a, offProgressOpenURL); /* fireClickEvent y offProgressOpenURL definidas en openNewURLInTheSameWindow.js */
		} else {
			alert("Página no disponible: " + buscadorURL);
		}
	}
	
}