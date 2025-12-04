/* Abre / cierra los páneles con listas de entidades */
/* Se utiliza para el caso de los árboles correspondientes a las opciones separados en partes independientes */

function openClosePanelArbolOpcion(x, event) { /* x apunta al <div> con class "contenedor-opcion-nueva" */
	var listadoOpcionesARevisar = document.getElementsByClassName("opcion-nueva");
	
	var opcionSeleccionada = x.parentElement;
	var panelOpcionSeleccionada = opcionSeleccionada.querySelector(".panel-opcion-seleccionada");
	var panelARevisar;
	var imagenBotonARevisar;
	var opcionTemas = panelOpcionSeleccionada.querySelector(".temas");
	var imagenBoton = x.querySelector(".contenedor-ver-mas-opcion-nueva");
	var fileNamePage;
	var fileToLoad;
	var numeroParte; 
	var fileNameSuffix;
	let arbolOpcionSeleccionada = opcionSeleccionada.querySelector(".arbol-opcion-seleccionada");
	if ( panelOpcionSeleccionada.style.display === "block" ) {
		
		/* Está abierto el panel */
		
		/* Cierra el div con la class "panel-opcion-seleccionada" */
		/* Cuando se cierra, el texto del botón debe cambiar a "Ver M&aacute;a" y el signo debe cambiar al signo más de color blanco */
		panelOpcionSeleccionada.style.display = "none";
		panelOpcionSeleccionada.style.transition = "all 0.75s ease-out";
		imagenBoton.firstElementChild.src = iconoAbrirRama;
	} else {

		/* Está cerrado el panel */
		
		/* Revisa si hay algún panel abierto y lo cierra */
		for (var k = 0; k < listadoOpcionesARevisar.length; k++) {
			panelARevisar = listadoOpcionesARevisar[k].querySelector(".panel-opcion-seleccionada");
			imagenBotonARevisar = listadoOpcionesARevisar[k].querySelector(".contenedor-ver-mas-opcion-nueva");
			if ( panelARevisar.style.display === "block" ) {

				/* Está abierto el panel */
				
				/* Cierra el div con la class "panel-opcion-seleccionada" */
				/* Cuando se cierra, el texto del botón debe cambiar a "Ver M&aacute;a" y el signo debe cambiar al signo más de color blanco */
				panelARevisar.style.display = "none";
				panelARevisar.style.transition = "all 0.75s ease-out";
				imagenBotonARevisar.firstElementChild.src = iconoAbrirRama;
			};
		};
		

		/* Abre el div con la class "panel-opcion-seleccionada" */
		/* Cuando se abre, el texto del botón debe cambiar a "Ver Menos" y el signo debe cambiar al signo menos de color blanco */

		if ( arbolOpcionSeleccionada == null ) { /* Si el árbol no está cargado, lo lee */
			document.body.classList.add('busy-cursor');
			x.style.cursor = "progress";

			/* Determina el número de la opción sobre la que se oprimió click */
			var opcionesASeleccionar = document.getElementsByClassName("opcion-nueva");
			var numeroOpcionSeleccionada = 0;
			var opcionASeleccionarToTest = opcionesASeleccionar[numeroOpcionSeleccionada];
			for (var i = 0; i < opcionesASeleccionar.length; i++) {
				if ( opcionASeleccionarToTest === opcionSeleccionada ) {
					window.value = numeroOpcionSeleccionada; /* Acá se graba la variable global windows.value */
					break;
				} else { 
					numeroOpcionSeleccionada++;
					opcionASeleccionarToTest = opcionesASeleccionar[numeroOpcionSeleccionada];
				};
			};
			
			/* Determina fileToLoad */
			fileNamePage = location.pathname.split("/").slice(-1); /* Ej. "t_1_normativa_tributaria.html" */
			fileToLoad = fileNamePage.toString();
			fileToLoad = fileToLoad.replace(".html", "");
			numeroParte = Number(window.value) + 1; /* Las partes se numeran desde 1, no desde 0 */ 
			fileNameSuffix = numeroParte.toString();
			if ( fileNameSuffix.length == 1 ) {
				fileNameSuffix = "_parte_0" + fileNameSuffix;
			} else {
				fileNameSuffix = "_parte_" + fileNameSuffix;
			};
			fileToLoad = fileToLoad + fileNameSuffix + ".html"; /* Ej. "t_1_normativa_tributaria_parte_01.html" */
			
			/* Lee el código HTML de la parte correspondiente a la opción sobre la cual se dio click */
			if ( !opcionTemas ) {
				loadParte(fileToLoad, includeParte, offProgressParte);
			} else {
				loadParte(fileToLoad, includeParteTemas, offProgressParte);
			}
		};

		panelOpcionSeleccionada.style.display = "block";
		panelOpcionSeleccionada.style.transition = "all 0.75s ease-in";
		imagenBoton.firstElementChild.src = iconoCerrarRama;
	}
	event.stopPropagation();
}


function loadParte(url, cFunction, callback) {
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

function includeParte(xhttp) {
	var divToAdd = document.getElementsByClassName("contenedor-panel-opcion-seleccionada");
	var htmlToAdd = xhttp.responseText;
	/* Luego agrega la lista de documentos correspondientes al año, que leyó el XMLHttpRequest */
	divToAdd[window.value].insertAdjacentHTML("afterbegin", htmlToAdd);
	
	/* Agrega los botones para navegar por las opciones que acaban de ser leídas */
	agregaBotonesNavegacion(divToAdd[window.value]);
}

function includeParteTemas(xhttp) {
	var divToAdd = document.getElementsByClassName("contenedor-panel-opcion-seleccionada");
	var htmlToAdd = xhttp.responseText;
	/* Luego agrega la lista de documentos correspondientes al año, que leyó el XMLHttpRequest */
	divToAdd[window.value].insertAdjacentHTML("afterbegin", htmlToAdd);
	
	/* Agrega los botones para navegar por las opciones que acaban de ser leídas */
	agregaBotonesNavegacionTemas(divToAdd[window.value]);
}

function offProgressParte() {
	var divToChangeCursor = document.getElementsByClassName("contenedor-opcion-nueva");
	divToChangeCursor[window.value].style.cursor = "pointer";
	document.body.classList.remove('busy-cursor');

}

