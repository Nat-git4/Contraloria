/* Este script agrega los botones de navegación a las secciones correspondientes a un árbol, cuando las secciones han sido separadas en partes */

/* Alternativas para seleccionar elementos con una misma class: 
  	 var yearArbol = x.getElementsByClassName("year-arbol"); The getElementsByClassName() and getElementsByTagName() methods return a live HTMLCollection. 
																																	  ^^^^
	 var yearArbol = x.querySelectorAll(".year-arbol"); The querySelectorAll() method returns a static NodeList. 
																								 ^^^^
*/

function agregaBotonesNavegacionTemas(x) { /* x apunta a "contenedor-panel-opcion-seleccionada" correspondiente a la opción sobre la cual se dio click.
										 	  x se asigna en el script openClosePanelOpcion_aux.js, en la  function includeParte(xhttp).
											  Se sabe a cuál opción se dio click porque se asigna la variable global window.value en la function
											  openClosePanelArbolOpcion. */
	/* Redefine text4 */
	let text4 = "' alt='Abrir / Cerrar todos' title='Abrir / Cerrar todos' onclick='openCloseMellizosTemas(this)'>";
	/*                                                                                     ^^^^                   */   
	
	let yearArbol = x.getElementsByClassName("year-arbol"); /* The getElementsByClassName() and getElementsByTagName() methods return a live HTMLCollection. */
	let clasificacionLetra = x.getElementsByClassName("clasificacion-letra");
	let clasificacionTema = x.getElementsByClassName("clasificacion-tema");
	let clasificacionTipoEntidad = x.getElementsByClassName("clasificacion-tipo-entidad");
	let IDDocumento = x.getElementsByClassName("id-documento");
	let tagToAdd;
	let siguienteULTag;
	let i;
	let html;
	if ( clasificacionLetra !== null ) {
		for ( i = 0; i < clasificacionLetra.length; i++ ) {
			tagToAdd = clasificacionLetra[i];
			siguienteULTag = tagToAdd.nextElementSibling; /* Siguiente hermano, no funciona con nextSibling */
														  /* No han sido agregados los tags posteriores a la clasificación especial */
			siguienteULTag.style.display = "none"; /* Para que funcione bien es necesario agregar este estilo */
  			                                       /* Aparecen cerradas las ramas con la class clasificacion-letra */  
			html = text1.concat(iconoAbrirRama, text2, text3, iconoExpandir, text4);
			tagToAdd.insertAdjacentHTML("afterend", html);
		}
	};
	if ( clasificacionTema !== null ) {
		for ( i = 0; i < clasificacionTema.length; i++ ) {
			tagToAdd = clasificacionTema[i];
			siguienteULTag = tagToAdd.nextElementSibling; /* Siguiente hermano, no funciona con nextSibling */
														  /* No han sido agregados los tags posteriores a la clasificación especial */
			siguienteULTag.style.display = "none"; /* Para que funcione bien es necesario agregar este estilo */
			                                       /* Aparecen cerrados los temas */  
			html = text1.concat(iconoAbrirRama, text2, text3, iconoExpandir, text4);
			tagToAdd.insertAdjacentHTML("afterend", html);
		}
	};
	if ( clasificacionTipoEntidad !== null ) {
		for ( i = 0; i < clasificacionTipoEntidad.length; i++ ) {
			tagToAdd = clasificacionTipoEntidad[i];
			siguienteULTag = tagToAdd.nextElementSibling; /* Siguiente hermano, no funciona con nextSibling */
														  /* No han sido agregados los tags posteriores a la clasificación especial */
			siguienteULTag.style.display = "block"; /* Para que funcione bien es necesario agregar este estilo */
  			                                       /* Aparecen cerradas las ramas con la class clasificacion-tipo-entidad */  
			html = text1.concat(iconoCerrarRama, text2, text3, iconoContraer, text4);
			tagToAdd.insertAdjacentHTML("afterend", html);
		}
	};
	if ( yearArbol !== null ) {
		for ( i = 0; i < yearArbol.length; i++ ) {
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
		for ( i = 0; i < IDDocumento.length; i++ ) {
			tagToAdd = IDDocumento[i];
			html = text5.concat(iconoIrArribaArbol, text6);
			tagToAdd.parentElement.insertAdjacentHTML("afterend", html);
		}
	};
}


/* Para probar el nombre del tag correspondiente a un nodo:
 	 let name = padreLITag.nodeName;
	 alert(name);
   Para revisar la lista de classes asignadas a un elemento:
 	 let listaClasses = spanTag.classList;
	 alert(listaClasses[0]);
   Para asignar el primer tag dependiente con una class:
     var ramaIsLetra = abueloULTag.querySelector(".clasificacion-letra");
   Lo siguiente no supe cómo hacerlo funcionar:
     var ramaIsLetra = spanTag.classList.contains('clasificacion-letra'); 
*/


/* Este script abre y cierra las ramas del mismo tipo que dependen del padre */

function openCloseMellizosTemas(x) {
	let padreLITag = x.parentElement; /* x apunta a la imagen sobre la cual se dio click */
	let abueloULTag = padreLITag.parentElement; 
	let spanTag = padreLITag.firstChild; /* Ejs. <li><span class="clasificacion-letra">...</span> ... */
										 /*		 <li><span class="clasificacion-tema">...</span> ... */
										 /*		 <li><span class="clasificacion-tipo-entidad">...</span> ... */
	let ramaIsYearArbol;
	let clasificacionLetra = abueloULTag.querySelectorAll(".clasificacion-letra"); /* Asigna todos los tags mellizos con la class "clasificacion-letra" */
	let clasificacionTema = abueloULTag.querySelectorAll(".clasificacion-tema"); /* Asigna todos los tags mellizos con la class "clasificacion-tema" */
	let clasificacionTipoEntidad = abueloULTag.querySelectorAll(".clasificacion-tipo-entidad"); /* Asigna todos los tags mellizos con la class "clasificacion-tipo-entidad" */
	let yearMellizos = abueloULTag.querySelectorAll(".year-arbol"); /* Asigna todos los tags mellizos con la class "year-arbol" */
	if ( spanTag.className === "clasificacion-letra" ) {
		ramaIsYearArbol = null;
	} else {
		if ( spanTag.className === "clasificacion-tema" ) {
			ramaIsYearArbol = null;
		} else {
			if ( spanTag.className === "clasificacion-tipo-entidad" ) {
				ramaIsYearArbol = null;
			} else {
				ramaIsYearArbol = abueloULTag.querySelector(".year-arbol"); /* Toma primer tag con la class "year-arbol" */
			};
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
	
	if ( spanTag.className === "clasificacion-letra" ) {

		for ( i = 0; i < clasificacionLetra.length; i++ ) {
			siguienteULTag = clasificacionLetra[i].nextElementSibling.nextElementSibling.nextElementSibling;
			/*                                            <img>              <img>              <ul>       */  
			imagenMellizos = clasificacionLetra[i].nextElementSibling.nextElementSibling;
			imagenIndividual = clasificacionLetra[i].nextElementSibling;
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

		/* Si las opciones con class "clasificacion-letra" están cerradas, enfoca la opción sobre la que se da click */
		/* para que aparezca en la parte alta de la pantalla una vez sea abierta por el click						 */
		/* Si las opciones están abiertas, enfoca el <div> con la class "opcion-nueva"                               */
		if ( estadoMellizos == "estanCerrados" ) {
			/* Enfoca el tag <li> del cual depende el tag <img> sobre el que se dio click */
			clickedLITag.scrollIntoView(true);
		} else {
			/* Enfoca el <div> con la class ".opcion-nueva" de la cual depende el tag <img> sobre el que se dio click */
			let localPadreLITag = clasificacionLetra[0].parentElement; /* clasificacionLetra[0] es el primer mellizo de la rama sobre la que se dio click */
			const opcionSeleccionada = localPadreLITag.closest(".opcion-nueva");
			/* Ayuda:                                                                                                   */
			/* https://stackoverflow.com/questions/22119673/find-the-closest-ancestor-element-that-has-a-specific-class */
			opcionSeleccionada.scrollIntoView(true);
		};
		
	};
	
	if ( spanTag.className === "clasificacion-tema" ) {

		for ( i = 0; i < clasificacionTema.length; i++ ) {
			siguienteULTag = clasificacionTema[i].nextElementSibling.nextElementSibling.nextElementSibling;
			/*                                           <img>              <img>              <ul>       */  
			imagenMellizos = clasificacionTema[i].nextElementSibling.nextElementSibling;
			imagenIndividual = clasificacionTema[i].nextElementSibling;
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

		/* Si las opciones con class "clasificacion-tema" están cerradas, enfoca la opción sobre la que se da click */
		/* para que aparezca en la parte alta de la pantalla una vez sea abierta por el click						*/
		/* Si las opciones están abiertas, enfoca el <div> con la class "clasificacion-letra"                       */
		if ( estadoMellizos == "estanCerrados" ) {
			/* Enfoca el tag <li> del cual depende el tag <img> sobre el que se dio click */
			clickedLITag.scrollIntoView(true);
		} else {
			/* Enfoca el <div> con la class "clasificacion-letra" de la cual depende el tag <img> sobre el que se dio click */
			let localPadreLITag = clasificacionTema[0].parentElement; /* clasificacionTema[0] es el primer mellizo de la rama sobre la que se dio click */
			let localAbueloULTag = localPadreLITag.parentElement;
			let localBisAbueloLITag = localAbueloULTag.parentElement;
			localBisAbueloLITag.scrollIntoView(true);
		};
		
	};
	
	if ( spanTag.className === "clasificacion-tipo-entidad" ) {

		for (i = 0; i < clasificacionTipoEntidad.length; i++) {
			siguienteULTag = clasificacionTipoEntidad[i].nextElementSibling.nextElementSibling.nextElementSibling;
			/*                                                  <img>              <img>              <ul>       */  
			imagenMellizos = clasificacionTipoEntidad[i].nextElementSibling.nextElementSibling;
			imagenIndividual = clasificacionTipoEntidad[i].nextElementSibling;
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

		/* Si las opciones con class "clasificacion-tipo-entidad" están cerradas, enfoca la opción sobre la que se da click */
		/* para que aparezca en la parte alta de la pantalla una vez sea abierta por el click				  			    */
		/* Si las opciones están abiertas, enfoca el <div> con la class "clasificacion-tema"                                */
		if ( estadoMellizos == "estanCerrados" ) {
			/* Enfoca el tag <li> del cual depende el tag <img> sobre el que se dio click */
			clickedLITag.scrollIntoView(true);
		} else {
			/* Enfoca el <div> con la class "clasificacion-tema" de la cual depende el tag <img> sobre el que se dio click  */
			let localPadreLITag = clasificacionTipoEntidad[0].parentElement; /* clasificacion-tipo-entidad[0] es el primer mellizo de la rama sobre la que se dio click */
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
		/* Si las opciones están abiertas, enfoca el <div> con la class "clasificacion-tipo-entidad" de la cual depende */
		/* la opción sobre la que se da click 																			*/
		if ( estadoMellizos == "estanCerrados" ) {
			/* Enfoca el tag <li> del cual depende el tag <img> sobre el que se dio click */
			clickedLITag.scrollIntoView(true);
		} else {
			/* Enfoca al bisabuelo, que corresponde a un tag <li> */
			let localPadreLITag = yearMellizos[0].parentElement; /* yearMellizos[0] es el primer mellizo de la rama sobre la que se dio click */
			let localAbueloULTag = localPadreLITag.parentElement;
			let localBisAbueloLITag = localAbueloULTag.parentElement;
			localBisAbueloLITag.scrollIntoView(true);
		};	
	};
}

