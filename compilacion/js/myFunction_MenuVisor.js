/* Toggle between adding and removing the "responsive" class to menu-superior when the user clicks on the icon */
function myFunctionFranjaMenuInstitucional() {
	var x = document.getElementById("miMenu-superior-franja-menu-institucional");
	var iconoMenu = document.getElementsByClassName("logo-menu-franja-menu-institucional")[0];

	if (x.className === "menu-vertical-franja-menu-institucional") {
		x.className += " responsive-menu-superior";
		if (x.style.display === "block") {
			x.style.display = "none";
			iconoMenu.src = "../images/" + iconoMenuAbrir;
		}
		else {
			x.style.display = "block";
			iconoMenu.src = "../images/" + iconoMenuCerrar;
		}
	} else {
		x.className = "menu-vertical-franja-menu-institucional";
		if (x.style.display === "block") {
			x.style.display = "none";
			iconoMenu.src = "../images/" + iconoMenuAbrir;
		}
		else {
			x.style.display = "block";
			iconoMenu.src = "../images/" + iconoMenuCerrar;
		}
	}
}

window.addEventListener("resize", pageResizeFunction);

function pageResizeFunction() {
	var menuVerticalFranjaMenuInstitucional = document.getElementsByClassName("menu-vertical-franja-menu-institucional")[0];
	var iconoMenu = document.getElementsByClassName("logo-menu-franja-menu-institucional")[0];
	
	/* Si menu-vertical-franja-menu-institucional está abierto, lo cierra */
	if ( menuVerticalFranjaMenuInstitucional.style.display === "block" ) {
		menuVerticalFranjaMenuInstitucional.style.display = "none";
		iconoMenu.src = "../images/" + iconoMenuAbrir;
	}
};

