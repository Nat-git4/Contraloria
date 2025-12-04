/* Asigna MouseOver y MouseOut */
botonMenuInstitucionalAddListener();

/* Toggle between adding and removing the "responsive" class to menu-superior when the user clicks on the icon */
function myFunctionFranjaMenuInstitucional() {
	let x = document.getElementById("miMenu-superior-franja-menu-institucional");
	let iconoMenu = document.getElementsByClassName("logo-menu-franja-menu-institucional")[0];

	if (x.className === "menu-vertical-franja-menu-institucional") {
		x.className += " responsive-menu-superior";
		if (x.style.display === "block") {
			x.style.display = "none";
			iconoMenu.src = "compilacion/images/" + iconoMenuAbrir;
		}
		else {
			x.style.display = "block";
			iconoMenu.src = "compilacion/images/" + iconoMenuCerrar;
		}
	} else {
		x.className = "menu-vertical-franja-menu-institucional";
		if (x.style.display === "block") {
			x.style.display = "none";
			iconoMenu.src = "compilacion/images/" + iconoMenuAbrir;
		}
		else {
			x.style.display = "block";
			iconoMenu.src = "compilacion/images/" + iconoMenuCerrar;
		}
	}
}

function botonMenuInstitucionalMouseOver() {
	let botonMenuInstitucional = document.getElementsByClassName("icon-menu-franja-menu-institucional")[0];
	let x = document.getElementById("miMenu-superior-franja-menu-institucional");
	let iconoMenu = document.getElementsByClassName("logo-menu-franja-menu-institucional")[0];

	if (x.className === "menu-vertical-franja-menu-institucional") {
		if (x.style.display === "block") {
			iconoMenu.src = "compilacion/images/" + iconoMenuCerrarHover;
		}
		else {
			iconoMenu.src = "compilacion/images/" + iconoMenuAbrirHover;
		}
	} else {
		if (x.style.display === "block") {
			iconoMenu.src = "compilacion/images/" + iconoMenuCerrarHover;
		}
		else {
			iconoMenu.src = "compilacion/images/" + iconoMenuAbrirHover;
		}
	};
	
	botonMenuInstitucional.style.color = "var(--colorTextoMenuHover)"; 
}

function botonMenuInstitucionalMouseOut() {
	let botonMenuInstitucional = document.getElementsByClassName("icon-menu-franja-menu-institucional")[0];
	let x = document.getElementById("miMenu-superior-franja-menu-institucional");
	let iconoMenu = document.getElementsByClassName("logo-menu-franja-menu-institucional")[0];

	if (x.className === "menu-vertical-franja-menu-institucional") {
		if (x.style.display === "block") {
			iconoMenu.src = "compilacion/images/" + iconoMenuCerrar;
		}
		else {
			iconoMenu.src = "compilacion/images/" + iconoMenuAbrir;
		}
	} else {
		if (x.style.display === "block") {
			iconoMenu.src = "compilacion/images/" + iconoMenuCerrar;
		}
		else {
			iconoMenu.src = "compilacion/images/" + iconoMenuAbrir;
		}
	};
	
	botonMenuInstitucional.style.color = "var(--colorTextoMenu)"; 
}	

function botonMenuInstitucionalAddListener() {
	let botonMenuInstitucional = document.getElementsByClassName("icon-menu-franja-menu-institucional")[0];
	botonMenuInstitucional.addEventListener("mouseover", botonMenuInstitucionalMouseOver);
	botonMenuInstitucional.addEventListener("mouseout", botonMenuInstitucionalMouseOut);
}



window.addEventListener("resize", pageResizeFunction);

function pageResizeFunction() {
	let menuVerticalFranjaMenuInstitucional = document.getElementsByClassName("menu-vertical-franja-menu-institucional")[0];
	let iconoMenu = document.getElementsByClassName("logo-menu-franja-menu-institucional")[0];
	
	/* Si menu-vertical-franja-menu-institucional está abierto, lo cierra */
	if ( menuVerticalFranjaMenuInstitucional.style.display === "block" ) {
		menuVerticalFranjaMenuInstitucional.style.display = "none";
		iconoMenu.src = "compilacion/images/" + ionoMenuAbrir;
	}
};

