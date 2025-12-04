function loadLetra(url, cFunction, callback) {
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

function showLetra(xhttp) {
	var divToAdd = document.getElementsByClassName("grid-contenedor-panel-materias-letra");
	var htmlToAdd = xhttp.responseText;
	/* Primero borra los EventListeners de los divs con class "opcion-nueva" */
	verMasMateriaRemoveListener();

	/* Luego borra los hijos del div con la class "grid-contenedor-panel-materias-letra" */
	removeItems("grid-contenedor-panel-materias-letra");

	/* Luego agrega la lista de entidades correspondientes a la letra, que leyó el XMLHttpRequest */
	divToAdd[0].insertAdjacentHTML("afterbegin", htmlToAdd);
	
	/* Luego agrega los EventListeners de los divs con class "opcion-nueva" */
	verMasMateriaAddListener();
}

function offProgress() {
	document.body.classList.remove('busy-cursor');
}

