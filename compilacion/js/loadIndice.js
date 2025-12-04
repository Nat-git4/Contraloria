function loadIndice(url, cFunction, callback) {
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

function includeIndice(xhttp) {
	var divToAdd = document.getElementsByClassName("panel-indice");
	var htmlToAdd = xhttp.responseText;
	/* Luego agrega la lista de documentos correspondientes al año, que leyó el XMLHttpRequest */
	divToAdd[0].insertAdjacentHTML("afterbegin", htmlToAdd);
}

function offProgressIndice() {
	document.body.classList.remove('busy-cursor');
}

