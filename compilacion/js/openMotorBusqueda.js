/* function fireClickEvent() está en el script openNewURLInTheSameWindow.js */
/* function offProgressOpenURL() está en el script openNewURLInTheSameWindow.js */

// this function will setup a virtual anchor element
// and fire click handler to open new URL in another room
// it works better than location.href=something or location.reload()
function openMotorBusqueda(compendio) {
  var targetURL = "herramientas_busqueda.html?c=";
  targetURL = targetURL.concat(compendio);

  var a = document.createElement('a');
  a.href   = targetURL;
  a.target = "_blank";
  document.body.classList.add('busy-cursor');
  fireClickEvent(a, offProgressOpenURL);
}

