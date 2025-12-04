/* Los íconos están definidos en iconsDefinitions.js */

function normal_verMas_opcion_nueva(x) {
	let panelBotonVerMas = x.querySelector(".ver-mas-opcion-nueva");
	let textoBotonVerMas = panelBotonVerMas.querySelector(".texto-ver-mas-opcion-nueva");
	let imagenBotonVerMasStyle = panelBotonVerMas.querySelector(".contenedor-ver-mas-opcion-nueva-style");
	let imagenOpcionNueva = x.querySelector(".imagen-opcion-nueva");
	let imagenOpcionNuevaStyle = x.querySelector(".imagen-opcion-nueva-style");

	panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)";
	panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
	panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
	panelBotonVerMas.style.transition = "background-color 0.4s";

	textoBotonVerMas.style.color = "var(--colorTextoBotonVerMas)";
	textoBotonVerMas.style.textDecoration = "none";

	imagenBotonVerMasStyle.innerHTML = iconoConsultar;
	imagenBotonVerMasStyle.style.color = "var(--colorTextoBotonVerMas)";
	
	imagenOpcionNueva.style.backgroundColor = "var(--colorBackgroundImagenOpcionNueva)";
	imagenOpcionNuevaStyle.innerHTML = iconoOpcionNueva;
	imagenOpcionNuevaStyle.style.color = "var(--colorImagenOpcion)";
}

