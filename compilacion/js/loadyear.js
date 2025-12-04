function loadYear(url, cFunction, callback) {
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

function showYear(xhttp) {
	var divToAdd = document.getElementsByClassName("grid-contenedor-panel-documentos-year");
	var htmlToAdd = xhttp.responseText;
	/* Primero borra los EventListeners de los divs con class "opcion-nueva" */
	verMasRemoveListener();

	/* Luego borra los hijos del div con la class "grid-contenedor-panel-documentos-year" */
	removeItems("grid-contenedor-panel-documentos-year");

	/* Luego agrega la lista de documentos correspondientes al año, que leyó el XMLHttpRequest */
	divToAdd[0].insertAdjacentHTML("afterbegin", htmlToAdd);
	
	/* Luego agrega los EventListeners de los divs con class "opcion-nueva" */
	verMasAddListener();
}

function offProgress() {
	document.body.classList.remove('busy-cursor');
}

