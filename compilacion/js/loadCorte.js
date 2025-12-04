function loadCorte(url, cFunction) { /* Ejecutado por function navegacionFunction(), que hace parte de:                */
                                     /* navegacionFunctionIndex.js, navegacionFunction.js y navegacionFunctionVisor.js */
	var xhttp;
	xhttp=new XMLHttpRequest();
	xhttp.onreadystatechange = function() {
		if (this.readyState == 4 && this.status == 200) {
			cFunction(this);
		}
	};
	xhttp.open("GET", url, true);
	xhttp.send();
}

function showCorte(xhttp) { /* cFunction de function loadCorte(url, cFunction) */
	var divToAdd = document.getElementsByClassName("actualizacion");
	var corte = xhttp.responseText;
	divToAdd[0].innerHTML = divToAdd[0].innerHTML + corte;
}

