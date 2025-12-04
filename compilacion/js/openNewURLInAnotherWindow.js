/* function fireClickEvent() está en el script openNewURLInTheSameWindow.js */
/* function offProgressOpenURL() está en el script openNewURLInTheSameWindow.js */
/* function doesFileExist() está en el script openNewURLInTheSameWindow.js */

// this function will setup a virtual anchor element
// and fire click handler to open new URL in the same room
// it works better than location.href=something or location.reload()
function openNewURLInAnotherWindow(panel, targetURL, target_type) {
	if ( doesFileExist(targetURL) ) { /* Definida en openNewURLInTheSameWindow.js */
		/* panel.style.backgroundColor = "rgba(0,0,0,.02)"; */ /* Cambia el color del &iacute;tem sobre el que se dio el click */
		var a = document.createElement('a');
		a.href = targetURL;
		a.target = target_type;
		document.body.classList.add('busy-cursor');
		fireClickEvent(a, offProgressOpenURL); /* fireClickEvent y offProgressOpenURL definidas en openNewURLInTheSameWindow.js */
	} else {
		alert("Página no disponible");
	}
}


function openSUINInAnotherWindow(panel, targetURL, target_type) {
	/*if ( doesURLExist(targetURL) ) {*/ /* Definida en openNewURLInTheSameWindow.js */
		/* panel.style.backgroundColor = "rgba(0,0,0,.02)"; */ /* Cambia el color del &iacute;tem sobre el que se dio el click */
		var a = document.createElement('a');
		a.href = targetURL;
		a.target = target_type;
		document.body.classList.add('busy-cursor');
		fireClickEvent(a, offProgressOpenURL); /* fireClickEvent y offProgressOpenURL definidas en openNewURLInTheSameWindow.js */
	/*} else {
		alert("Página no disponible");
	}*/
}
