var panelLateralMenuAux = document.getElementsByClassName("panel-lateral-menu")[0];

function closeMenuContextualAux() {
	closeMenuContextual(); /* Definido en menuContextual.js, menuContextualIndex.js y menuContextualVisor.js */
}

function loadMenuContextual(url, cFunction, callback) { /* Ejecutado por function navegacionFunction(), que hace parte de:                */
                                                        /* navegacionFunctionIndex.js, navegacionFunction.js y navegacionFunctionVisor.js */
	var xhttp;
	xhttp=new XMLHttpRequest();
	xhttp.onreadystatechange = function() {
		if (this.readyState == 4 && this.status == 200) {
			cFunction(this);
			callback();
		}
	};
	xhttp.open("GET", url, true);
	xhttp.send();
}

function includeMenuContextual(xhttp) { /* Es el cFunction de  function loadMenuContextual(url, cFunction, callback) */
	var divToAdd = document.getElementsByClassName("panel-lateral-menu");
	var htmlToAdd = xhttp.responseText;
	/* Luego agrega el código del menú contextual, que leyó el XMLHttpRequest */
	divToAdd[0].insertAdjacentHTML("afterbegin", htmlToAdd);
}

/* Hasta 20210614 las siguientes instrucciones estaban en menuContextual....js */
/* Se requieren acá, justo después de haber cargado el panel con el menú contextual */
function agregaEventosMenuContextual() { /* Es el callback de  function loadMenuContextual(url, cFunction, callback) */
	var opcionesMenu = document.getElementsByClassName("opcion-menu");
	var i;
	for (i = 0; i < opcionesMenu.length; i++) {
		opcionesMenu[i].addEventListener("mouseover", verMasMouseOverOpcionMenu);
		opcionesMenu[i].addEventListener("mouseout", verMasMouseOutOpcionMenu);
	}
	
}
