function loadCorte(url, cFunction) {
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

function showCorte(xhttp) {
	var divToAdd = document.getElementsByClassName("actualizacion");
	var corte = xhttp.responseText;
	divToAdd[0].innerHTML = divToAdd[0].innerHTML + corte;
	
	var divToAdd = document.getElementsByClassName("ultima-actualizacion");
	divToAdd[0].innerHTML = divToAdd[0].innerHTML + corte;
}

