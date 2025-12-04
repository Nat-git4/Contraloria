/* Este script agrega los botones de navegación a las secciones correspondientes a un árbol, cuando las secciones han sido separadas en partes */

/* Alternativas para seleccionar elementos con una misma class: 
  	 var yearArbol = x.getElementsByClassName("year-arbol"); The getElementsByClassName() and getElementsByTagName() methods return a live HTMLCollection. 
																																	  ^^^^
	 var yearArbol = x.querySelectorAll(".year-arbol"); The querySelectorAll() method returns a static NodeList. 
																								 ^^^^
*/

var text1 = "&nbsp;<img class='boton-abrir-cerrar-rama' src='";
var text2 = "' alt='Abrir / Cerrar este' title='Abrir / Cerrar este' onclick='openCloseHijos(this)'>";
var text3 = "&nbsp;<img class='boton-abrir-cerrar-ramas-mellizas' src='";
var text5 = "&nbsp;<img class='boton-arriba' src='";
var text6 = "' alt='Arriba' title='Arriba' onclick='enfocaOpcion(this)'>";

function agregaBotonesNavegacion(x) { /* x apunta a "contenedor-panel-opcion-seleccionada" correspondiente a la opción sobre la cual se dio click.
									     x se asigna en el script openClosePanelOpcion_aux.js, en la  function includeParte(xhttp).
									     Se sabe a cuál opción se dio click porque se asigna la variable global window.value en la function
									     openClosePanelArbolOpcion. */
	let text4 = "' alt='Abrir / Cerrar todos' title='Abrir / Cerrar todos' onclick='openCloseMellizos(this)'>";
	/*                                                                                     ^^^^              */   

	let yearArbol = x.getElementsByClassName("year-arbol"); /* The getElementsByClassName() and getElementsByTagName() methods return a live HTMLCollection. */
	let clasificacionEspecialArbol = x.getElementsByClassName("clasificacion-especial");
	let subClasificacionEspecialArbol = x.getElementsByClassName("sub-clasificacion-especial");
	let IDDocumento = x.getElementsByClassName("id-documento");
	let tagToAdd;
	let siguienteULTag;
	let i;
	let html;
	if ( clasificacionEspecialArbol !== null ) {
		for (i = 0; i < clasificacionEspecialArbol.length; i++) {
			tagToAdd = clasificacionEspecialArbol[i];
			siguienteULTag = tagToAdd.nextElementSibling; /* Siguiente hermano, no funciona con nextSibling */
														  /* No han sido agregados los tags posteriores a la clasificación especial */
			siguienteULTag.style.display = "none"; /* Para que funcione bien es necesario agregar este estilo */
  			                                       /* Aparecen cerradas las ramas con la class clasificacion-especial */  
			html = text1.concat(iconoAbrirRama, text2, text3, iconoExpandir, text4);
			tagToAdd.insertAdjacentHTML("afterend", html);
		}
	};
	if ( subClasificacionEspecialArbol !== null ) {
		for (i = 0; i < subClasificacionEspecialArbol.length; i++) {
			tagToAdd = subClasificacionEspecialArbol[i];
			siguienteULTag = tagToAdd.nextElementSibling; /* Siguiente hermano, no funciona con nextSibling */
														  /* No han sido agregados los tags posteriores a la clasificación especial */
			siguienteULTag.style.display = "none"; /* Para que funcione bien es necesario agregar este estilo */
  			                                       /* Aparecen cerradas las ramas con la class sub-clasificacion-especial */  
			html = text1.concat(iconoAbrirRama, text2, text3, iconoExpandir, text4);
			tagToAdd.insertAdjacentHTML("afterend", html);
		}
	};
	if ( yearArbol !== null ) {
		for (i = 0; i < yearArbol.length; i++) {
			tagToAdd = yearArbol[i];
			siguienteULTag = tagToAdd.nextElementSibling; /* Siguiente hermano, no funciona con nextSibling */
														  /* No han sido agregados los tags posteriores al año */
			siguienteULTag.style.display = "none"; /* Para que funcione bien es necesario agregar este estilo */
  			                                        /* Aparecen cerradas las ramas con la class year-arbol */  
			html = text1.concat(iconoAbrirRama, text2, text3, iconoExpandir, text4);
			tagToAdd.insertAdjacentHTML("afterend", html);
		}
	};
	if ( IDDocumento !== null ) {
		for (i = 0; i < IDDocumento.length; i++) {
			tagToAdd = IDDocumento[i];
			html = text5.concat(iconoIrArribaArbol, text6);
			tagToAdd.parentElement.insertAdjacentHTML("afterend", html);
		}
	};
}


/* Este script abre y cierra los hijos de una rama */

function openCloseHijos(x) {
	let siguienteULTag = x.nextElementSibling.nextElementSibling; /* Ya fueron agregados los tags posteriores a la clasificación especial y al año */
	/*                            <img>               <ul>                                                                                         */       
	let imagenMellizos = x.nextElementSibling;
	if ( siguienteULTag.style.display === "block" ) {
		/* Cierra el inmediato siguiente tag <ul> */
		siguienteULTag.style.display = "none";
		x.style.transition = "rotate 1s";
		x.style.transform = "rotate(0deg)";
		imagenMellizos.src = iconoExpandir;
		imagenMellizos.style.width = "var(--botonRamasMellizasExpandirWidth)";
	} else {
		/* Abre el inmediato siguiente tag <ul> */
		siguienteULTag.style.display = "block";
		x.style.transition = "rotate 1s";
		x.style.transform = "rotate(-180deg)";
		imagenMellizos.src = iconoContraer;
		imagenMellizos.style.width = "var(--botonRamasMellizasContraerWidth)";
	}
}


/* Para probar el nombre del tag correspondiente a un nodo:
 	 let name = padreLITag.nodeName;
	 alert(name);
   Para revisar la lista de classes asignadas a un elemento:
 	 let listaClasses = spanTag.classList;
	 alert(listaClasses[0]);
   Para asignar el primer tag dependiente con una class:
     var ramaIsClasificacionEspecial = abueloULTag.querySelector(".clasificacion-especial");
   Lo siguiente no supe cómo hacerlo funcionar:
     var ramaIsClasificacionEspecial = spanTag.classList.contains('clasificacion-especial'); 
*/


/* Este script abre y cierra las ramas del mismo tipo que dependen del padre */

function openCloseMellizos(x) {
	let padreLITag = x.parentElement; /* x apunta a la imagen sobre la cual se dio click */
	let abueloULTag = padreLITag.parentElement; 
	let spanTag = padreLITag.firstChild; /* Ejs. <li><span class="clasificacion-especial">...</span> ... */
										 /*		 <li><span class="sub-clasificacion-especial">...</span> ... */
	let ramaIsYearArbol;
	let clasificacionEspecialMellizos = abueloULTag.querySelectorAll(".clasificacion-especial"); /* Asigna todos los tags mellizos con la class "clasificacion-especial" */
	let subClasificacionEspecialMellizos = abueloULTag.querySelectorAll(".sub-clasificacion-especial"); /* Asigna todos los tags mellizos con la class "sub-clasificacion-especial" */
	let yearMellizos = abueloULTag.querySelectorAll(".year-arbol"); /* Asigna todos los tags mellizos con la class "year-arbol" */
	if ( spanTag.className === "clasificacion-especial" ) {
		ramaIsYearArbol = null;
	} else {
		if ( spanTag.className === "sub-clasificacion-especial" ) {
			ramaIsYearArbol = null;
		} else {
			ramaIsYearArbol = abueloULTag.querySelector(".year-arbol"); /* Toma primer tag con la class "year-arbol" */
		};
	};
	let clickedLITag = padreLITag;
	let siguienteULTag;
	let estadoMellizos;
	let imagenMellizos;
	let imagenIndividual;
	let i;

	/* Determina si el actual mellizo está abierto o cerrado, para determinar cómo deben estar todos los demás */
	siguienteULTag = x.nextElementSibling;
	if ( siguienteULTag.style.display == "none" ) {
		estadoMellizos = "estanCerrados";
	} else {
		estadoMellizos = "estanAbiertos";
	};
	
	if ( spanTag.className === "clasificacion-especial" ) {

		for ( i = 0; i < clasificacionEspecialMellizos.length; i++ ) {
			siguienteULTag = clasificacionEspecialMellizos[i].nextElementSibling.nextElementSibling.nextElementSibling;
			/*                                                      <img>              <img>              <ul>       */  
			imagenMellizos = clasificacionEspecialMellizos[i].nextElementSibling.nextElementSibling;
			imagenIndividual = clasificacionEspecialMellizos[i].nextElementSibling;
			if ( estadoMellizos == "estanAbiertos" ) {
				/* Cierra el inmediato siguiente tag <ul> */
				siguienteULTag.style.display = "none";
				imagenMellizos.src = iconoExpandir;
				imagenMellizos.style.width = "var(--botonRamasMellizasExpandirWidth)";
				imagenIndividual.style.transition = "rotate 1s";
				imagenIndividual.style.transform = "rotate(0deg)";
			} else {
				/* Abre el inmediato siguiente tag <ul> */
				siguienteULTag.style.display = "block";
				imagenMellizos.src = iconoContraer;
				imagenMellizos.style.width = "var(--botonRamasMellizasContraerWidth)";
				imagenIndividual.style.transition = "rotate 1s";
				imagenIndividual.style.transform = "rotate(-180deg)";
			}
		};

		/* Si las opciones con class "clasificacion-especial" están cerradas, enfoca la opción sobre la que se da click */
		/* para que aparezca en la parte alta de la pantalla una vez sea abierta por el click							*/
		/* Si las opciones están abiertas, enfoca el <div> con la class "opcion-nueva"                                  */
		if ( estadoMellizos == "estanCerrados" ) {
			/* Enfoca el tag <li> del cual depende el tag <img> sobre el que se dio click */
			clickedLITag.scrollIntoView(true);
		} else {
			/* Enfoca el <div> con la class ".opcion-nueva" de la cual depende el tag <img> sobre el que se dio click */
			let localPadreLITag = clasificacionEspecialMellizos[0].parentElement; /* clasificacionEspecialMellizos[0] es el primer mellizo de la rama sobre la que se dio click */
			const opcionSeleccionada = localPadreLITag.closest(".opcion-nueva");
			/* Ayuda:                                                                                                   */
			/* https://stackoverflow.com/questions/22119673/find-the-closest-ancestor-element-that-has-a-specific-class */
			opcionSeleccionada.scrollIntoView(true);
		};
		
	};
	
	if ( spanTag.className === "sub-clasificacion-especial" ) {
		
		for ( i = 0; i < subClasificacionEspecialMellizos.length; i++ ) {
			siguienteULTag = subClasificacionEspecialMellizos[i].nextElementSibling.nextElementSibling.nextElementSibling;
			/*                                                          <img>              <img>              <ul>       */  
			imagenMellizos = subClasificacionEspecialMellizos[i].nextElementSibling.nextElementSibling;
			imagenIndividual = subClasificacionEspecialMellizos[i].nextElementSibling;
			if ( estadoMellizos == "estanAbiertos" ) {
				/* Cierra el inmediato siguiente tag <ul> */
				siguienteULTag.style.display = "none";
				imagenMellizos.src = iconoExpandir;
				imagenMellizos.style.width = "var(--botonRamasMellizasExpandirWidth)";
				imagenIndividual.style.transition = "rotate 1s";
				imagenIndividual.style.transform = "rotate(0deg)";
			} else {
				/* Abre el inmediato siguiente tag <ul> */
				siguienteULTag.style.display = "block";
				imagenMellizos.src = iconoContraer;
				imagenMellizos.style.width = "var(--botonRamasMellizasContraerWidth)";
				imagenIndividual.style.transition = "rotate 1s";
				imagenIndividual.style.transform = "rotate(-180deg)";
			}
		};

		/* Si las opciones con class "sub-clasificacion-especial" están cerradas, enfoca la opción sobre la que se da   */
		/* click para que aparezca en la parte alta de la pantalla una vez sea abierta por el click						*/
		/* Si las opciones están abiertas, enfoca el <div> con la class "clasificacion-especial" de la cual depende     */
		/* la opción sobre la que se da click 																			*/
		if ( estadoMellizos == "estanCerrados" ) {
			/* Enfoca el tag <li> del cual depende el tag <img> sobre el que se dio click */
			clickedLITag.scrollIntoView(true);
		} else {
			/* Enfoca al bisabuelo, que corresponde a un tag <li> */
			let localPadreLITag = subClasificacionEspecialMellizos[0].parentElement; /* subClasificacionEspecialMellizos[0] es el primer mellizo de la rama sobre la que se dio click */
			let localAbueloULTag = localPadreLITag.parentElement;
			let localBisAbueloLITag = localAbueloULTag.parentElement;
			localBisAbueloLITag.scrollIntoView(true);
		};
	};
	
	if ( spanTag.className === "year-arbol" ) {
		for (i = 0; i < yearMellizos.length; i++) {
			siguienteULTag = yearMellizos[i].nextElementSibling.nextElementSibling.nextElementSibling;
			/*                                     <img>              <img>              <ul>       */  
			imagenMellizos = yearMellizos[i].nextElementSibling.nextElementSibling;
			imagenIndividual = yearMellizos[i].nextElementSibling;
			if ( estadoMellizos == "estanAbiertos" ) {
				/* Cierra el inmediato siguiente tag <ul> */
				siguienteULTag.style.display = "none";
				imagenMellizos.src = iconoExpandir;
				imagenMellizos.style.width = "var(--botonRamasMellizasExpandirWidth)";
				imagenIndividual.style.transition = "rotate 1s";
				imagenIndividual.style.transform = "rotate(0deg)";
			} else {
				/* Abre el inmediato siguiente tag <ul> */
				siguienteULTag.style.display = "block";
				imagenMellizos.src = iconoContraer;
				imagenMellizos.style.width = "var(--botonRamasMellizasContraerWidth)";
				imagenIndividual.style.transition = "rotate 1s";
				imagenIndividual.style.transform = "rotate(-180deg)";
			}
		};

		/* Si las opciones con class "year-arbol" están cerradas, enfoca la opción sobre la que se da click para que    */
		/* aparezca en la parte alta de la pantalla una vez sea abierta por el click					             	*/
		/* Si las opciones están abiertas, enfoca el <div> con la class "clasificacion-especial" o la class             */
		/* "sub-clasificacion-especial", según corresponda, de la cual depende la opción sobre la que se da click 		*/
		if ( estadoMellizos == "estanCerrados" ) {
			/* Enfoca el tag <li> del cual depende el tag <img> sobre el que se dio click */
			clickedLITag.scrollIntoView(true);
		} else {
			/* Enfoca al bisabuelo, que corresponde a un tag <li> */
			let localPadreLITag = yearMellizos[0].parentElement; /* yearMellizos[0] es el primer mellizo de la rama sobre la que se dio click */
			let localAbueloULTag = localPadreLITag.parentElement;
			let localBisAbuelo = localAbueloULTag.parentElement;
			if ( localBisAbuelo.className === "arbol-opcion-seleccionada" ) {
				const opcionSeleccionada = localBisAbuelo.closest(".opcion-nueva");
				/* Ayuda:                                                                                                   */
				/* https://stackoverflow.com/questions/22119673/find-the-closest-ancestor-element-that-has-a-specific-class */
				opcionSeleccionada.scrollIntoView(true);
			} else {
				localBisAbuelo.scrollIntoView(true);
			};
		};	
	};
}


/* Este script sube al div con class "opcion-nueva" y lo enfoca al comienzo de la página */

function enfocaOpcion(x) {
	let padreLITag = x.parentElement; /* x apunta a la imagen sobre la cual se dio click */
	const opcionSeleccionada = padreLITag.closest(".opcion-nueva");
	/* Ayuda:                                                                                                   */
	/* https://stackoverflow.com/questions/22119673/find-the-closest-ancestor-element-that-has-a-specific-class */
	opcionSeleccionada.scrollIntoView(true);
}
