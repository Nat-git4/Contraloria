/* function fireClickEvent() está en el script openNewURLInTheSameWindow.js */
/* function offProgressOpenURL() está en el script openNewURLInTheSameWindow.js */
/* function doesFileExist() está en el script openNewURLInTheSameWindow.js */

// this function will setup a virtual anchor element
// and fire click handler to open new URL in the same room
// it works better than location.href=something or location.reload()
function openNewURLInTheSameWindow_withEvent(panel, targetURL, event) {
	if ( doesFileExist(targetURL) ) {
		var a = document.createElement('a');
		a.href = targetURL;
		document.body.classList.add('busy-cursor');
		fireClickEvent(a, offProgressOpenURL);
		event.stopPropagation();
	} else {
		alert("Página no disponible");
	}
}

