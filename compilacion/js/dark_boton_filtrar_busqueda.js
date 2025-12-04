function dark_boton_filtrar_busqueda(x) {
	var panel = x.querySelector(".filtrar-busqueda");
	var texto = panel.querySelector(".texto-filtrar-busqueda");
	var imagen = panel.querySelector(".contenedor-filtrar-busqueda");
	var panelFiltros = document.getElementsByClassName("panel-filtros-busqueda");
	panel.style.backgroundColor = "#209e55";
	panel.style.border = "1px solid #209e55"; 
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	texto.style.color = "#ffffff";
	if (panelFiltros[0].style.display === "block") {
		imagen.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
	} else {
		imagen.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	}
}
