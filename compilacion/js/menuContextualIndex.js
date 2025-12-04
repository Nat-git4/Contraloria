/* Abre el menú contextual */

iconoOpcionMenu      = "compilacion/images/noun-grid-3809764-009166.svg";
iconoOpcionMenuHover = "compilacion/images/noun-grid-3809764-009166.svg";

function openMenuContextual() {
	var panelMenuContextual = document.getElementsByClassName("panel-lateral-menu")[0];
	var panelBody = document.getElementsByTagName("body")[0];
	panelMenuContextual.style.display = "block";
	panelBody.style.overflow = "hidden"; /* The overflow property specifies whether to clip the content or to add scrollbars */
	                                     /* when the content of an element is too big to fit in the specified area. */
}

function closeMenuContextual() {
	var panelMenuContextual = document.getElementsByClassName("panel-lateral-menu")[0];
	var panelBody = document.getElementsByTagName("body")[0];
	panelMenuContextual.style.display = "none";
	panelBody.style.overflow = "visible";
}

/* Agrega listeners a los div con la class opcion-menu */

function verMasMouseOverOpcionMenu() {
	var contenedorOpcionMenu = this.querySelector(".contenedor-opcion-menu");
	var imagenOpcionMenu = contenedorOpcionMenu.querySelector(".imagen-opcion-menu");
	var tituloOpcionMenu = contenedorOpcionMenu.querySelector(".titulo-opcion-menu");
	contenedorOpcionMenu.style.backgroundColor = "var(--colorBackgroundOpcionMenuHover)"; 
	contenedorOpcionMenu.style.WebkitTransition = "background-color 0.4s";
	contenedorOpcionMenu.style.transition = "background-color 0.4s";
	imagenOpcionMenu.firstElementChild.src = iconoOpcionMenuHover;
	tituloOpcionMenu.style.color = "var(--colorTextoTituloOpcionMenuHover)";
}

function verMasMouseOutOpcionMenu() {
	var contenedorOpcionMenu = this.querySelector(".contenedor-opcion-menu");
	var imagenOpcionMenu = contenedorOpcionMenu.querySelector(".imagen-opcion-menu");
	var tituloOpcionMenu = contenedorOpcionMenu.querySelector(".titulo-opcion-menu");
	contenedorOpcionMenu.style.backgroundColor = "var(--colorBackgroundOpcionMenu)";
	contenedorOpcionMenu.style.WebkitTransition = "background-color 0.4s";
	contenedorOpcionMenu.style.transition = "background-color 0.4s";
	imagenOpcionMenu.firstElementChild.src = iconoOpcionMenu;
	tituloOpcionMenu.style.color = "var(--colorTextoTituloOpcionMenu)";
}	

/* Las siguientes instrucciones fueron pasadas a loadMenuContextual.js en 20210614  */
/* A partir de esa fecha fue separado el menú contextual a un archivo independiente */
/* Lo anterior evita que el menú contextual sea agregado a cada página que compone  */
/* la  compilación                                                                  */
/*
var opcionesMenu = document.getElementsByClassName("opcion-menu");
var i;
for (i = 0; i < opcionesMenu.length; i++) {
	opcionesMenu[i].addEventListener("mouseover", verMasMouseOverOpcionMenu);
	opcionesMenu[i].addEventListener("mouseout", verMasMouseOutOpcionMenu);
}
*/
