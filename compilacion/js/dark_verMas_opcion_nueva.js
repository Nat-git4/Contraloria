/* Los íconos están definidos en iconsDefinitions.js */

function dark_verMas_opcion_nueva(x) {
	let panelBotonVerMas = x.querySelector(".ver-mas-opcion-nueva");
	let textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	let imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	let imagenOpcionNueva = x.querySelector(".imagen-opcion-nueva");
	let imagenOpcionNuevaStyle = x.querySelector(".imagen-opcion-nueva-style");

	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)";
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";

	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMasHover)";
	textoBotonVerMas.style.textDecoration = "none";

	imagenBotonVerMasStyle.innerHTML = iconoConsultarHover;
	imagenBotonVerMasStyle.style.color = "var(--colorTextoBotonVerMasHover)";
	
	imagenOpcionNueva.style.backgroundColor = "var(--colorBackgroundImagenOpcionNuevaHover)";
	imagenOpcionNuevaStyle.innerHTML = iconoOpcionNuevaHover;
	imagenOpcionNuevaStyle.style.color = "var(--colorImagenOpcionHover)";
}
