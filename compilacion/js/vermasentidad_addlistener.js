/* Agrega listeners a los div con la class opcion-entidad */

function verMasMouseOverEntidad() {
	var panelVerMas = this.querySelector(".ver-mas-opcion-entidad");
	var texto = panelVerMas.querySelector(".texto-ver-mas-opcion-entidad");
	var imagenBotonVerMas = panelVerMas.querySelector(".contenedor-ver-mas-opcion-entidad");
	var imagenOpcion = this.querySelector(".imagen-opcion-entidad");
	var idEntidad = this.querySelector(".id-entidad");
	panelVerMas.style.backgroundColor = "#4d4d4d"; /* gris oscuro */
	panelVerMas.style.border = "1px solid #4d4d4d"; /* gris oscuro */
	panelVerMas.style.WebkitTransition = "background-color 0.4s";
	panelVerMas.style.transition = "background-color 0.4s";
	texto.style.color = "#ffffff"; /* blanco */
	imagenBotonVerMas.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	imagenOpcion.firstElementChild.src = "images/noun_Government_138161_blanco.svg"; 
	idEntidad.style.color = "#ffffff"; /* blanco */ /* Mantiene el mismo color cuando el mouse está sobre el botón */
}

function verMasMouseOutEntidad() {
	var panelVerMas = this.querySelector(".ver-mas-opcion-entidad");
	var texto = panelVerMas.querySelector(".texto-ver-mas-opcion-entidad");
	var imagenBotonVerMas = panelVerMas.querySelector(".contenedor-ver-mas-opcion-entidad");
	var imagenOpcion = this.querySelector(".imagen-opcion-entidad");
	var idEntidad = this.querySelector(".id-entidad");
	panelVerMas.style.backgroundColor = "#f5f8fa"; /* Fondo botón caso blanco */
	panelVerMas.style.border = "1px solid #d5d8db";  /* Borde gris claro */
	texto.style.color = "#4d4d4d"; /* gris oscuro */
	imagenBotonVerMas.firstElementChild.src = "images/noun_add_18981_gris.svg";
	imagenOpcion.firstElementChild.src = "images/noun_Government_138161_blanco.svg";
	idEntidad.style.color = "#ffffff"; /* blanco */
}	

function verMasEntidadAddListener() {
	var opcionEntidad = document.getElementsByClassName("opcion-entidad");
	var i;
	for (i = 0; i < opcionEntidad.length; i++) {
		opcionEntidad[i].addEventListener("mouseover", verMasMouseOverEntidad);
		opcionEntidad[i].addEventListener("mouseout", verMasMouseOutEntidad);
	}
}
