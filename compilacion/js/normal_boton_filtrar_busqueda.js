function normal_boton_filtrar_busqueda(x) {
	var panel = x.querySelector(".filtrar-busqueda");
	var texto = panel.querySelector(".texto-filtrar-busqueda");
	var imagen = panel.querySelector(".contenedor-filtrar-busqueda");
	var panelFiltros = document.getElementsByClassName("panel-filtros-busqueda");
	panel.style.backgroundColor = "#f5f8fa";
	panel.style.border = "1px solid #D5D8DB"; 
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	texto.style.color = "#205e35";
	if (panelFiltros[0].style.display === "block") {
		imagen.firstElementChild.src = "images/noun_Minus_18952_gris.svg";
	} else {
		imagen.firstElementChild.src = "images/noun_add_18981_gris.svg";
	}
}
