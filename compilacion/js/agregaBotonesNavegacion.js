/* Este script agrega los botones de navegación a las páginas correspondientes a un árbol */

/* La function agregaBotonesNavegacion() se ejecuta en el script onLoadPaginaArbol.js */

function agregaBotonesNavegacion() {
	var yearArbol = document.getElementsByClassName("year-arbol");
	var clasificacionEspecialArbol = document.getElementsByClassName("clasificacion-especial");
	var IDDocumento = document.getElementsByClassName("id-documento");
	var tagToAdd;
	var siguienteULTag;
	var i;
	if ( clasificacionEspecialArbol !== null ) {
		for (i = 0; i < clasificacionEspecialArbol.length; i++) {
			tagToAdd = clasificacionEspecialArbol[i];
			siguienteULTag = tagToAdd.nextElementSibling; /* Siguiente hermano, no funciona con nextSibling */
														  /* No han sido agregados los tags posteriores a la clasificación especial */
			siguienteULTag.style.display = "block"; /* Para que funcione bien es necesario agregar este estilo */
			let html = "&nbsp;<img class='boton-abrir-cerrar-rama' src='images/noun-move-3536445-008000.svg' alt='Abrir / Cerrar este' title='Abrir / Cerrar este' onclick='openCloseHijos(this)'>&nbsp;<img class='boton-abrir-cerrar-ramas-mellizas' src='images/noun-circle-3140058-008000.svg' alt='Abrir / Cerrar todos' title='Abrir / Cerrar todos' onclick='openCloseMellizos(this)'>";
			tagToAdd.insertAdjacentHTML("afterend", html);
		}
	};
	if ( yearArbol !== null ) {
		for (i = 0; i < yearArbol.length; i++) {
			tagToAdd = yearArbol[i];
			siguienteULTag = tagToAdd.nextElementSibling; /* Siguiente hermano, no funciona con nextSibling */
														  /* No han sido agregados los tags posteriores al año */
			siguienteULTag.style.display = "block"; /* Para que funcione bien es necesario agregar este estilo */
			let html = "&nbsp;<img class='boton-abrir-cerrar-rama' src='images/noun-move-3536445-008000.svg' alt='Abrir / Cerrar este' title='Abrir / Cerrar este' onclick='openCloseHijos(this)'>&nbsp;<img class='boton-abrir-cerrar-ramas-mellizas' src='images/noun-circle-3140058-008000.svg' alt='Abrir / Cerrar todos' title='Abrir / Cerrar todos' onclick='openCloseMellizos(this)'>";
			tagToAdd.insertAdjacentHTML("afterend", html);
		}
	};
	if ( IDDocumento !== null ) {
		for (i = 0; i < IDDocumento.length; i++) {
			tagToAdd = IDDocumento[i];
			let html = "&nbsp;<img class='boton-arriba' src='images/noun-triangle-up-1773733-008000.svg' alt='Arriba' title='Arriba' onclick='enfocaOpcion(this)'>";
			tagToAdd.parentElement.insertAdjacentHTML("afterend", html);
		}
	};
}


/* Este script abre y cierra los hijos de una rama */

function openCloseHijos(x) {
	var siguienteULTag = x.nextElementSibling.nextElementSibling; /* Ya fueron agregados los tags posteriores a la clasificación especial y al año */
	if ( siguienteULTag.style.display === "block" ) {
		/* Cierra el inmediato siguiente tag <ul> */
		siguienteULTag.style.display = "none";
	} else {
		/* Abre el inmediato siguiente tag <ul> */
		siguienteULTag.style.display = "block";
	}
}


/* Este script abre y cierra las ramas del mismo tipo que dependen del padre */

/* Para probar el nombre de l tag correspondiente a un nodo: */
/* 	let name = padreLITag.nodeName;                          */
/*	alert(name);                                             */

function openCloseMellizos(x) {
	var padreLITag = x.parentElement; /* x apunta a la imagen sobre la cual se dio click */
	var abueloULTag = padreLITag.parentElement; 
	var ramaIsClasificacionEspecial = abueloULTag.querySelector(".clasificacion-especial"); /* Toma primer tag con la class "clasificacion-especial" */
	var ramaIsYearArbol;
	if ( ramaIsClasificacionEspecial !== null ) {
		ramaIsYearArbol = null;
		var clasificacionEspecialMellizos = abueloULTag.querySelectorAll(".clasificacion-especial"); /* Asigna todos los tags mellizos con la class "clasificacion-especial" */
	} else {
		ramaIsYearArbol = abueloULTag.querySelector(".year-arbol"); /* Toma primer tag con la class "year-arbol" */
		var yearMellizos = abueloULTag.querySelectorAll(".year-arbol"); /* Asigna todos los tags mellizos con la class "year-arbol" */
	};
	var clickedLITag = padreLITag;
	var siguienteULTag;
	var estadoMellizos;
	var i;

	/* Determina si el actual mellizo está abierto o cerrado, para determinar cómo deben estar todos los demás */
	siguienteULTag = x.nextElementSibling;
	if ( siguienteULTag.style.display == "none" ) {
		estadoMellizos = "block";
	} else {
		estadoMellizos = "none";
	};
	
	if ( ramaIsClasificacionEspecial !== null ) {
		for (i = 0; i < clasificacionEspecialMellizos.length; i++) {
			siguienteULTag = clasificacionEspecialMellizos[i].nextElementSibling.nextElementSibling.nextElementSibling;
			/*                                                      <img>              <img>              <ul>       */  
			if ( estadoMellizos == "none" ) {
				/* Cierra el inmediato siguiente tag <ul> */
				siguienteULTag.style.display = "none";
			} else {
				/* Abre el inmediato siguiente tag <ul> */
				siguienteULTag.style.display = "block";
			}
		};
	};
	
	if ( ramaIsYearArbol !== null ) {
		for (i = 0; i < yearMellizos.length; i++) {
			siguienteULTag = yearMellizos[i].nextElementSibling.nextElementSibling.nextElementSibling;
			/*                                     <img>              <img>              <ul>       */  
			if ( estadoMellizos == "none" ) {
				/* Cierra el inmediato siguiente tag <ul> */
				siguienteULTag.style.display = "none";
			} else {
				/* Abre el inmediato siguiente tag <ul> */
				siguienteULTag.style.display = "block";
			}
		};
	};
}


/* Este script sube al div con class "opcion-nueva" y lo enfoca al comienzo de la página */

function enfocaOpcion(x) {
	var padreLITag = x.parentElement; /* x apunta a la imagen sobre la cual se dio click */
	const opcionSeleccionada = padreLITag.closest(".opcion-nueva");
	/* Ayuda:                                                                                                   */
	/* https://stackoverflow.com/questions/22119673/find-the-closest-ancestor-element-that-has-a-specific-class */
	opcionSeleccionada.scrollIntoView(true);
}


