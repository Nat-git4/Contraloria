/* this function can fire onclick handler for any DOM-Element */
function fireClickEvent(element, callback) {
  var evt = new window.MouseEvent('click', {
	  view: window,
	  bubbles: true,
	  cancelable: true
  });

  element.dispatchEvent(evt);
  callback();
}

// this function will setup a virtual anchor element
// and fire click handler to open new URL in the same room
// it works better than location.href=something or location.reload()
function openNewURLInTheSameWindow(panel, targetURL) {
	if ( doesFileExist(targetURL) ) { /* Definida en openNewURLInTheSameWindow.js */
		/* panel.style.backgroundColor = "rgba(0,0,0,.02)"; */ /* Cambia el color del &iacute;tem sobre el que se dio el click */
		var a = document.createElement('a');
		a.href = targetURL;
		document.body.classList.add('busy-cursor');
		fireClickEvent(a, offProgressOpenURL);
	} else {
		alert("Página no disponible");
	}
}

function offProgressOpenURL() { /* Corresponde al callback de function fireClickEvent(element, callback) */
	document.body.classList.remove('busy-cursor');
}

/* https://www.codegrepper.com/code-examples/javascript/how+to+check+if+file+exists+in+javascript */
function doesFileExist(urlToFile) {
    var xhr = new XMLHttpRequest();
    xhr.open('HEAD', urlToFile, false);
    xhr.send();
     
    if (xhr.status == "404") {
        return false;
    } else {
        return true;
    }
}

/* https://stackoverflow.com/questions/10926880/using-javascript-to-detect-whether-the-url-exists-before-display-in-iframe */
/* Trae la siguiente advertencia: 																						   */	
/* But notice that it will only work on the same origin. For another host, you will have to use a server-side language to  */
/* do that, which you will have to figure it out by yourself.                                                              */
/* --> NO funciona																										   */	
function doesURLExist(urlToOpen) {
    var request = new XMLHttpRequest();  
	request.open('GET', urlToOpen, true);
	request.onreadystatechange = function(){
		if ( request.readyState === 4 ) {
			if ( request.status === 404 ) {  
				return false;
			} else {
				return true;
			}
		}
	}
};