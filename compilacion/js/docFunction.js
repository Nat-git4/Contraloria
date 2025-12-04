/* script que carga automáticamente al cargar un documento, cumple los siguientes propósitos: */
/* - Asigna botonAActivar                                                                     */ 
/* - Asigna panelLateralModal                                                                 */ 
/* - Ejecuta docFunction()                                                                    */
/* - Asigna el evento onclick, que cierra el panel lateral modal al hacer click por fuera del */
/*   panel modal                                                                              */
/* - Asigna el evento onresize al tag body, que cierra el panel lateral modal al hacer resize */
/*   y reasigna el evento onclick que cierra el mismo panel                                   */

/* Trabaja así:                                                                               */ 
/* El panel-lateral-modal aparece para anchos de pantalla menores a 1200px                    */
/* El panel-botones aparece horizontal para anchos de pantalla menores a 768px                */
/* Si cambian los límites deben ajustarse los siguientes scripts y css:                       */
/* - docFunction.js                                                                           */
/* - botonSeleccionado.js                                                                     */
/* - botonActivado.js                                                                         */
/* - visor_grid.css - .grid-contenedor-panel-botones                                          */
/* - visor_paneles_botones.css                                                                */

var botonAActivar = document.getElementsByClassName("boton-busqueda")[0];
var panelLateralModal = document.getElementsByClassName("panel-lateral-modal")[0];

function loadDocBotonesActivos(filename, url, callBackFunction) {
	var xhttp;
	xhttp=new XMLHttpRequest();
	xhttp.onreadystatechange = function() {
		if (this.readyState == 4 && this.status == 200) {
			callBackFunction(this, filename);
		}
	};
	xhttp.open("GET", url, true);
	xhttp.send();
}

function activaBotones(xhttp, filename) {
	var pathPaneles      = "paneles/";
	var sufijoFileToLoad;
	var fileExt          = ".html";
	var fileToLoad       = pathPaneles.concat(filename, sufijoFileToLoad, fileExt);
	var eachLine         = xhttp.responseText.split('\n');
	var boton;
	/* Activa los botones correspondientes al archivo *_BA.txt, leído por docFunction() */
	for (var i = 1; i < 3; i++) { /* Fue eliminado el boton-datos, pero el archivo _BA sigue completo */
		if  ( i == 1 ) {
			boton = document.getElementsByClassName("boton-busqueda")[0];
		} else 
		if  ( i == 2 ) {
			boton            = document.getElementsByClassName("boton-indice")[0];
			sufijoFileToLoad = "_indice";
			fileToLoad       = pathPaneles.concat(filename, sufijoFileToLoad, fileExt);
			if ( eachLine[i] == 1 ) {
				document.body.classList.add('busy-cursor');
				loadIndice(fileToLoad, includeIndice, offProgressIndice);
			}
		} 
		
		/* Muestra u oculta el botón correspondiente */
		if ( i > 0 ) {
			if ( eachLine[i] == 1 ) {  
				boton.style.display = "flex";
			} else {
				boton.style.display = "none";
			}
		}
	}
	
	/* DIAN no maneja botones modales */
	/*
	var botonesModales = document.getElementsByClassName("boton-modal");
	// El boton-modal correspondiente al documento siempre debe estar visible 
	botonesModales[0].style.display = "block";
	for (var i = 0; i < 3; i++) {
		// Muestra u oculta el botón modal correspondiente 
		if ( eachLine[i] == 1 ) {
			botonesModales[i + 1].style.display = "block";
		} else {
			botonesModales[i + 1].style.display = "none";
		}
	}				
	*/
}

function docFunction(filename, event) {
	/* Se ejecuta al cargar un documento */
	/* Lee el archivo de configuracion de botones */
	var pathPaneles      = "paneles/";
	var sufijoFileToLoad = "_BA";
	var fileExt          = ".txt";
	var fileToLoad       = pathPaneles.concat(filename, sufijoFileToLoad, fileExt);
	loadDocBotonesActivos(filename, fileToLoad, activaBotones);
	
	
	/* Activa el botonAActivar */
	/* botonSeleccionado cambia el estilo del botón seleccionado y abre el panel correspondiente al botón oprimido */
	/* botonSeleccionado debe funcionar únicamente para anchos de pantalla mayores a 1580px */
	/* botonActivado se diferencia de botonSeleccionado en que abre el panel-lateral-modal */
	/* El panel-lateral-modal aparece para anchos de pantalla menores a 1200px */
	/* El panel-botones aparece horizontal para anchos de pantalla menores a 768px */
	
	var y = window.matchMedia("(min-width: 1200px)"); 
	if ( y.matches ) {
		botonSeleccionado(botonAActivar); /* Caso pantallas de más de 1200 px de ancho */
		                                  /* Al hacer click sobre un botón debe abrirse el panel-lateral-modal */
	} 
	
	/* Asigna el onclick del div con la class "boton-cerrar-panel-modal" */  
	var botonCerrarPanelModal = document.getElementsByClassName("boton-cerrar-panel-modal")[0];
	var z = window.matchMedia("(min-width: 768px)");
	if ( z.matches ) {
		botonCerrarPanelModal.addEventListener("click", closePanelLateralModal);
	} else {
		botonCerrarPanelModal.addEventListener("click", closePanelContenidoModal);
	}
	
	/* Asigna los event listener de los botones para el cambio del tamaño del texto, para ir arriba y para buscar */
	/* Está en el script navegacionFunctionVisor.js */
	navegacionFunction();

	/* Asigna los event listener de los botones especiales del visor */
	activaDesactivaCVJAsAddListener();
	
	/* Asigna el evento onclick del botón download */
	if ( document.querySelector(".panel-descargas") == null ) {
		botonDownload_add_OnClick(filename);
	}
}

/* When the user clicks anywhere outside of the modal, close it */
window.onclick = function(event) {
	if ( event.target == panelLateralModal ) {
		closePanelLateralModal();
	}
}

/* Acciones onresize */
document.getElementsByTagName("body")[0].onresize = function() {
	var panelLateralModal = document.getElementsByClassName("panel-lateral-modal")[0];
	var y = window.matchMedia("(max-width: 768px)");
	
	/* Si panel-lateral-modal está abierto, lo cierra */
	if ( panelLateralModal.style.display === "block" ) {
		closePanelLateralModal();
	}
	
	/* Los estilos de los botones de panel-botones cambian en 2 monentos: */
	/* - Cuando el ancho de la pantalla es mayor a 1200px, en cuyo caso se muestra el botón activo con un color diferente */
	/* - Cuando el ancho de la pantalla es menor a 768px, en cuyo caso los botones se trasladan a una fila encima del documento, no a la izquierda */
	deSeleccionaBotonPanelBotones();
	
	/* Reasigna el event listener del div con class "boton-cerrar-panel-modal" */
	var botonCerrarPanelModal = document.getElementsByClassName("boton-cerrar-panel-modal")[0];
	var z = window.matchMedia("(min-width: 768px)");
	if ( z.matches ) {
		botonCerrarPanelModal.removeEventListener("click", closePanelContenidoModal);
		botonCerrarPanelModal.addEventListener("click", closePanelLateralModal);
	} else {
		botonCerrarPanelModal.removeEventListener("click", closePanelLateralModal);
		botonCerrarPanelModal.addEventListener("click", closePanelContenidoModal);
	}
}

function deSeleccionaBotonPanelBotones() {
	/* Esta función ajusta los estilos de los botones del panel-botones según el ancho de la pantalla, cuando hay resize */
	
	var y = window.matchMedia("(min-width: 768px)");
	var z = window.matchMedia("(min-width: 1200px)");
	
	var numeroBotonAActivar;
	var numeroPanelActivo;
	var panelAuxiliar = document.getElementsByClassName("panel-auxiliar")[0];
	var panelToTest;
	var flag_hayPanelVisible;
	flag_hayPanelVisible = 0; /* No hay un panel visible dentro de panel-auxiliar */
	numeroBotonAActivar = -1;
	panelToTest = panelAuxiliar.firstElementChild;
	numeroPanelActivo = 0;
	while ( panelToTest !== null ) { 
		if ( panelToTest.style.display == "block"  ) {
			flag_hayPanelVisible = 1;
			break;
		} 
		panelToTest = panelToTest.nextElementSibling;
		numeroPanelActivo++;
	} 
	
	if ( flag_hayPanelVisible == 1 ) {
		numeroBotonAActivar = numeroPanelActivo
	} else {
		numeroBotonAActivar = 0; /* Logra activar el panel por defecto, que es el panel de búsquedas */
	}
	
	var boton;
	/* Asigna el boton cuyo estilo debe ser revisado */
	for (var i = 1; i < 3; i++) {
		if  ( i == 1 ) {
			boton = document.getElementsByClassName("boton-busqueda")[0];
		} else 
		if  ( i == 2 ) {
			boton = document.getElementsByClassName("boton-indice")[0];
		} 

		if ( !y.matches ) {
			/* Ancho menor a 768px */
			boton.style.backgroundColor = "var(--colorBackgroundBotonSencilloPanelBotonesVisor)"; 
			if ( boton.style.width == "121px" ) {
				boton.style.width = "36px";
				if ( boton.style.borderLeftWidth == "2px" ) {
					boton.style.borderLeft = "1px solid var(--colorBordeBotonPanelBotonesVisor)";
				};
				if ( boton.style.borderLeftColor !== "var(--colorBordeBotonPanelBotonesVisor)" ) {
					boton.style.borderColor = "var(--colorBordeBotonPanelBotonesVisor)"; 
				}
			} else 
			if ( boton.style.width == "120px" ) {
				boton.style.width = "36px";
			}
		} else {
			/* Ancho mayor a 768px */
			boton.style.backgroundColor = "var(--colorBackgroundBotonPanelBotonesVisor)";
			if ( boton.style.width == "36px" ) {
				boton.style.width = "120px";
			} 
			if ( !z.matches ) {
				/* Caso entre 768px y 1200px */
				if ( boton.style.borderLeftWidth == "2px" ) {
					boton.style.borderLeft = "1px solid var(--colorBordeBotonPanelBotonesVisor)";
				};
				if ( boton.style.borderLeftColor !== "var(--colorBordeBotonPanelBotonesVisor)" ) {
					boton.style.borderColor = "var(--colorBordeBotonPanelBotonesVisor)"; 
				}
			} else {
				/* Caso ancho mayor a 1200px */
				if ( i == numeroBotonAActivar ) {
					boton.style.backgroundColor = "var(--colorBackgroundBotonPanelBotonesVisorActivado)"; 
					boton.style.borderLeft = "2px solid var(--colorBordeBotonPanelBotonesVisorActivado)"; 
					boton.style.width = "121px";
				}
				if ( flag_hayPanelVisible == 0 ) { /* Si previamente no fue seleccionado un panel, selecciona el panel de búsquedas por defecto */
												   /* Por ejemplo, cuando al cargar la página el ancho es menor a 1200px */
					botonSeleccionado(botonAActivar); /* Panel correspondiente a boton-busqueda */
				}
			}
		}
	}				
}

/* Asigna el evento onclick del botón download */
function botonDownload_add_OnClick(filename) {
	var pathDocumentosPDF = "pdf/";
	var fileExt          = ".pdf";
	var fileToDownload   = pathDocumentosPDF.concat(filename, fileExt);
	var botonDownload    = document.getElementsByClassName("boton-download-sencillo")[0];
	botonDownload.addEventListener("click", function(event) {
		descargarDocumento(fileToDownload);
		event.preventDefault();
	});
}

/* Función ejecutada por el botón download */
function descargarDocumento(fileToDownload) {
	/* function fireClickEvent() está en el script openNewURLInTheSameWindow.js */
	/* function offProgressOpenURL() está en el script openNewURLInTheSameWindow.js */
	var a = document.createElement('a');
	a.href = fileToDownload;
	a.target = "_blank";
	document.body.classList.add('busy-cursor');
	fireClickEvent(a, offProgressOpenURL);
}

function gup( name )
{
  name = name.replace(/[\[]/,"\\\[").replace(/[\]]/,"\\\]");
  var regexS = "[\\?&]"+name+"=([^&#]*)";
  var regex = new RegExp( regexS );
  var results = regex.exec( window.location.href );
  if( results == null )
    return "";
  else
    return results[1];
}

function resaltar(){
	var texto="";
	var encontro=0;
	var donde=0;
	valo=gup("resaltar");
	if (valo!=""){
		val=valo.split("+");
		valor=val.join("|");
		reemplazar=RegExp("^("+valor+")$","i");
		texto=documentoDOM = document.getElementsByClassName('panel-documento')[0].innerHTML
		txt=texto.split(">");
		for (x=0;x<txt.length;x++){
			desde=(txt[x].indexOf("<")!=-1)?txt[x].indexOf("<"):0;
			tempP=txt[x].slice(0,desde);
			tempU=txt[x].slice(desde);
			tempPx=tempP.split(" ");
			for(y=0;y<tempPx.length;y++){
				if(tempPx[y].search(reemplazar)!=-1 ){
					tempPx[y]="<a name=\u0022busqre\u0022><span class=\u0022busq\u0022 id=\u0022busqre" + y + "\u0022 style=\u0022background-Color:yellow;\u0022>"+tempPx[y]+"</span></a>";
					encontro+=1;
				}
			}
			tempP=tempPx.join(" ");
			for (r=0;r<val.length;r++){
				tempR=RegExp(val[r],"i");
				if (val[r].indexOf(" ")!=-1 && tempP.search(tempR)!=-1){
					tempP=tempP.replace(tempR,"<a name=\u0022busqre\u0022><span class=\u0022busq\u0022 id=\u0022busqre" + r + "\u0022 style=\u0022background-Color:yellow;\u0022>"+val[r]+"</a>");
					encontro+=1;
				}
			}
			txt[x]=tempP+tempU;
		}
		 document.getElementsByClassName('panel-documento')[0].innerHTML=txt.join(">");
		return true;
	}
	return false;
}
