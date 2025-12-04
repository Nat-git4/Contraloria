/* Agrega listeners a los div con la class grid-contenedor-opcion-... */

function verMasMouseOverOpcionNivel_01() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-01");
	var panelListaOpcionesNivel_02 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-01" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-02" */
	var imagenOpcionNivel_01 = this.querySelector(".imagen-opcion-nivel-01");
	var tituloOpcionNivel_01 = this.querySelector(".titulo-opcion-nivel-01");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_01 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-01");
		var imagenBotonVerMasOpcionNivel_01 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-01");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_01.style.color = "var(--colorTextoBotonVerMasHover)";
	}
	if ( panelListaOpcionesNivel_02 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_01.firstElementChild.src = "images/Plus Blanco.svg";
		}
		imagenOpcionNivel_01.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	} else {
		/* Si el mouse estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panelListaOpcionesNivel_02" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color blanco, si estÃ¡ abierto debe aparecer el signo menos de color blanco */
		if ( panelListaOpcionesNivel_02.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_01.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
				textoBotonVerMasOpcionNivel_01.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_01.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_01.firstElementChild.src = "images/Plus Blanco.svg";
				textoBotonVerMasOpcionNivel_01.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_01.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		}
	}
	imagenOpcionNivel_01.style.marginLeft = "26px";
	imagenOpcionNivel_01.style.backgroundColor = "var(--colorBackgroundBotonTablaContenidoHover)";
	imagenOpcionNivel_01.style.borderColor = "var(--colorBordeBotonTablaContenidoHover)";
	imagenOpcionNivel_01.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_01.style.transition = "background-color 0.4s";
	tituloOpcionNivel_01.style.color = "var(--colorTextoTituloOpcionHover)"; /* Mantiene el mismo color cuando el mouse estÃ¡ sobre el botÃ³n */
}

function verMasMouseOutOpcionNivel_01() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-01");
	var panelListaOpcionesNivel_02 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-01" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-02" */
	var imagenOpcionNivel_01 = this.querySelector(".imagen-opcion-nivel-01");
	var tituloOpcionNivel_01 = this.querySelector(".titulo-opcion-nivel-01");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_01 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-01");
		var imagenBotonVerMasOpcionNivel_01 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-01");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_01.style.color = "var(--colorTextoBotonVerMas)";
	}
	if ( panelListaOpcionesNivel_02 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_01.firstElementChild.src = "images/plus_icon.svg";
		}
		imagenOpcionNivel_01.firstElementChild.src = "images/noun_add_18981_negro.svg";
	} else {
		/* Si el mouse NO estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panelListaOpcionesNivel_02" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color rojo, si estÃ¡ abierto debe aparecer el signo menos de color rojo */
		if ( panelListaOpcionesNivel_02.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_01.firstElementChild.src = "images/noun_Minus_18952_rojo.svg";
				textoBotonVerMasOpcionNivel_01.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_01.firstElementChild.src = "images/noun_Minus_18952_negro.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_01.firstElementChild.src = "images/plus_icon.svg";
				textoBotonVerMasOpcionNivel_01.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_01.firstElementChild.src = "images/noun_add_18981_negro.svg";
		}
	}
	imagenOpcionNivel_01.style.marginLeft = "31px";
	imagenOpcionNivel_01.style.backgroundColor = "var(--colorBackgroundBotonTablaContenido)";
	imagenOpcionNivel_01.style.borderColor = "var(--colorBordeBotonTablaContenido)";
	imagenOpcionNivel_01.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_01.style.transition = "background-color 0.4s";
	tituloOpcionNivel_01.style.color = "var(--colorTextoTituloOpcion)";
}	

function verMasMouseOverOpcionNivel_02() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-02");
	var panelListaOpcionesNivel_03 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-02" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-03" */
	var imagenOpcionNivel_02 = this.querySelector(".imagen-opcion-nivel-02");
	var tituloOpcionNivel_02 = this.querySelector(".titulo-opcion-nivel-02");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_02 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-02");
		var imagenBotonVerMasOpcionNivel_02 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-02");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_02.style.color = "var(--colorTextoBotonVerMasHover)";
	}
	if ( panelListaOpcionesNivel_03 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_02.firstElementChild.src = "images/Plus Blanco.svg";
		}
		imagenOpcionNivel_02.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	} else {
		/* Si el mouse estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color blanco, si estÃ¡ abierto debe aparecer el signo menos de color blanco */
		if ( panelListaOpcionesNivel_03.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_02.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
				textoBotonVerMasOpcionNivel_02.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_02.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_02.firstElementChild.src = "images/Plus Blanco.svg";
				textoBotonVerMasOpcionNivel_02.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_02.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		}
	}
	imagenOpcionNivel_02.style.marginLeft = "26px";
	imagenOpcionNivel_02.style.backgroundColor = "var(--colorBackgroundBotonTablaContenidoHover)";
	imagenOpcionNivel_02.style.borderColor = "var(--colorBordeBotonTablaContenidoHover)";
	imagenOpcionNivel_02.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_02.style.transition = "background-color 0.4s";
	tituloOpcionNivel_02.style.color = "var(--colorTextoTituloOpcionHover)"; /* Mantiene el mismo color cuando el mouse estÃ¡ sobre el botÃ³n */
}

function verMasMouseOutOpcionNivel_02() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-02");
	var panelListaOpcionesNivel_03 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-02" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-03" */
	var imagenOpcionNivel_02 = this.querySelector(".imagen-opcion-nivel-02");
	var tituloOpcionNivel_02 = this.querySelector(".titulo-opcion-nivel-02");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_02 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-02");
		var imagenBotonVerMasOpcionNivel_02 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-02");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_02.style.color = "var(--colorTextoBotonVerMas)";
	}
	if ( panelListaOpcionesNivel_03 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_02.firstElementChild.src = "images/plus_icon.svg";
		}
		imagenOpcionNivel_02.firstElementChild.src = "images/noun_add_18981_negro.svg";
	} else {
		/* Si el mouse NO estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color rojo, si estÃ¡ abierto debe aparecer el signo menos de color rojo */
		if ( panelListaOpcionesNivel_03.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_02.firstElementChild.src = "images/noun_Minus_18952_rojo.svg";
				textoBotonVerMasOpcionNivel_02.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_02.firstElementChild.src = "images/noun_Minus_18952_negro.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_02.firstElementChild.src = "images/plus_icon.svg";
				textoBotonVerMasOpcionNivel_02.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_02.firstElementChild.src = "images/noun_add_18981_negro.svg";
		}
	}
	imagenOpcionNivel_02.style.marginLeft = "31px";
	imagenOpcionNivel_02.style.backgroundColor = "var(--colorBackgroundBotonTablaContenido)";
	imagenOpcionNivel_02.style.borderColor = "var(--colorBordeBotonTablaContenido)";
	imagenOpcionNivel_02.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_02.style.transition = "background-color 0.4s";
	tituloOpcionNivel_02.style.color = "var(--colorTextoTituloOpcion)";
}	

function verMasMouseOverOpcionNivel_03() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-03");
	var panelListaOpcionesNivel_04 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-03" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-04" */
	var imagenOpcionNivel_03 = this.querySelector(".imagen-opcion-nivel-03");
	var tituloOpcionNivel_03 = this.querySelector(".titulo-opcion-nivel-03");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_03 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-03");
		var imagenBotonVerMasOpcionNivel_03 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-03");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_03.style.color = "var(--colorTextoBotonVerMasHover)";
	}
	if ( panelListaOpcionesNivel_04 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_03.firstElementChild.src = "images/Plus Blanco.svg";
		}
		imagenOpcionNivel_03.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	} else {
		/* Si el mouse estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color blanco, si estÃ¡ abierto debe aparecer el signo menos de color blanco */
		if ( panelListaOpcionesNivel_04.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_03.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
				textoBotonVerMasOpcionNivel_03.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_03.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_03.firstElementChild.src = "images/Plus Blanco.svg";
				textoBotonVerMasOpcionNivel_03.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_03.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		}
	}
	imagenOpcionNivel_03.style.marginLeft = "26px";
	imagenOpcionNivel_03.style.backgroundColor = "var(--colorBackgroundBotonTablaContenidoHover)";
	imagenOpcionNivel_03.style.borderColor = "var(--colorBordeBotonTablaContenidoHover)";
	imagenOpcionNivel_03.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_03.style.transition = "background-color 0.4s";
	tituloOpcionNivel_03.style.color = "var(--colorTextoTituloOpcionHover)"; /* Mantiene el mismo color cuando el mouse estÃ¡ sobre el botÃ³n */
}

function verMasMouseOutOpcionNivel_03() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-03");
	var panelListaOpcionesNivel_04 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-03" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-04" */
	var imagenOpcionNivel_03 = this.querySelector(".imagen-opcion-nivel-03");
	var tituloOpcionNivel_03 = this.querySelector(".titulo-opcion-nivel-03");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_03 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-03");
		var imagenBotonVerMasOpcionNivel_03 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-03");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_03.style.color = "var(--colorTextoBotonVerMas)";
	}
	if ( panelListaOpcionesNivel_04 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_03.firstElementChild.src = "images/plus_icon.svg";
		}
		imagenOpcionNivel_03.firstElementChild.src = "images/noun_add_18981_negro.svg";
	} else {
		/* Si el mouse NO estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color rojo, si estÃ¡ abierto debe aparecer el signo menos de color rojo */
		if ( panelListaOpcionesNivel_04.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_03.firstElementChild.src = "images/noun_Minus_18952_rojo.svg";
				textoBotonVerMasOpcionNivel_03.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_03.firstElementChild.src = "images/noun_Minus_18952_negro.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_03.firstElementChild.src = "images/plus_icon.svg";
				textoBotonVerMasOpcionNivel_03.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_03.firstElementChild.src = "images/noun_add_18981_negro.svg";
		}
	}
	imagenOpcionNivel_03.style.marginLeft = "31px";
	imagenOpcionNivel_03.style.backgroundColor = "var(--colorBackgroundBotonTablaContenido)";
	imagenOpcionNivel_03.style.borderColor = "var(--colorBordeBotonTablaContenido)";
	imagenOpcionNivel_03.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_03.style.transition = "background-color 0.4s";
	tituloOpcionNivel_03.style.color = "var(--colorTextoTituloOpcion)";
}	

function verMasMouseOverOpcionNivel_04() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-04");
	var panelListaOpcionesNivel_05 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-04" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-05" */
	var imagenOpcionNivel_04 = this.querySelector(".imagen-opcion-nivel-04");
	var tituloOpcionNivel_04 = this.querySelector(".titulo-opcion-nivel-04");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_04 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-04");
		var imagenBotonVerMasOpcionNivel_04 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-04");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_04.style.color = "var(--colorTextoBotonVerMasHover)";
	}
	if ( panelListaOpcionesNivel_05 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_04.firstElementChild.src = "images/Plus Blanco.svg";
		}
		imagenOpcionNivel_04.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	} else {
		/* Si el mouse estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color blanco, si estÃ¡ abierto debe aparecer el signo menos de color blanco */
		if ( panelListaOpcionesNivel_05.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_04.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
				textoBotonVerMasOpcionNivel_04.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_04.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_04.firstElementChild.src = "images/Plus Blanco.svg";
				textoBotonVerMasOpcionNivel_04.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_04.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		}
	}
	imagenOpcionNivel_04.style.marginLeft = "26px";
	imagenOpcionNivel_04.style.backgroundColor = "var(--colorBackgroundBotonTablaContenidoHover)";
	imagenOpcionNivel_04.style.borderColor = "var(--colorBordeBotonTablaContenidoHover)";
	imagenOpcionNivel_04.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_04.style.transition = "background-color 0.4s";
	tituloOpcionNivel_04.style.color = "var(--colorTextoTituloOpcionHover)"; /* Mantiene el mismo color cuando el mouse estÃ¡ sobre el botÃ³n */
}

function verMasMouseOutOpcionNivel_04() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-04");
	var panelListaOpcionesNivel_05 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-04" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-05" */
	var imagenOpcionNivel_04 = this.querySelector(".imagen-opcion-nivel-04");
	var tituloOpcionNivel_04 = this.querySelector(".titulo-opcion-nivel-04");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_04 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-04");
		var imagenBotonVerMasOpcionNivel_04 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-04");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_04.style.color = "var(--colorTextoBotonVerMas)";
	}
	if ( panelListaOpcionesNivel_05 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_04.firstElementChild.src = "images/plus_icon.svg";
		}
		imagenOpcionNivel_04.firstElementChild.src = "images/noun_add_18981_negro.svg";
	} else {
		/* Si el mouse NO estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color rojo, si estÃ¡ abierto debe aparecer el signo menos de color rojo */
		if ( panelListaOpcionesNivel_05.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_04.firstElementChild.src = "images/noun_Minus_18952_rojo.svg";
				textoBotonVerMasOpcionNivel_04.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_04.firstElementChild.src = "images/noun_Minus_18952_negro.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_04.firstElementChild.src = "images/plus_icon.svg";
				textoBotonVerMasOpcionNivel_04.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_04.firstElementChild.src = "images/noun_add_18981_negro.svg";
		}
	}
	imagenOpcionNivel_04.style.marginLeft = "31px";
	imagenOpcionNivel_04.style.backgroundColor = "var(--colorBackgroundBotonTablaContenido)";
	imagenOpcionNivel_04.style.borderColor = "var(--colorBordeBotonTablaContenido)";
	imagenOpcionNivel_04.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_04.style.transition = "background-color 0.4s";
	tituloOpcionNivel_04.style.color = "var(--colorTextoTituloOpcion)";
}	

function verMasMouseOverOpcionNivel_05() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-05");
	var panelListaOpcionesNivel_06 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-05" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-06" */
	var imagenOpcionNivel_05 = this.querySelector(".imagen-opcion-nivel-05");
	var tituloOpcionNivel_05 = this.querySelector(".titulo-opcion-nivel-05");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_05 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-05");
		var imagenBotonVerMasOpcionNivel_05 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-05");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_05.style.color = "var(--colorTextoBotonVerMasHover)";
	}
	if ( panelListaOpcionesNivel_06 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_05.firstElementChild.src = "images/Plus Blanco.svg";
		}
		imagenOpcionNivel_05.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	} else {
		/* Si el mouse estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color blanco, si estÃ¡ abierto debe aparecer el signo menos de color blanco */
		if ( panelListaOpcionesNivel_06.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_05.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
				textoBotonVerMasOpcionNivel_05.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_05.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_05.firstElementChild.src = "images/Plus Blanco.svg";
				textoBotonVerMasOpcionNivel_05.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_05.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		}
	}
	imagenOpcionNivel_05.style.marginLeft = "26px";
	imagenOpcionNivel_05.style.backgroundColor = "var(--colorBackgroundBotonTablaContenidoHover)";
	imagenOpcionNivel_05.style.borderColor = "var(--colorBordeBotonTablaContenidoHover)";
	imagenOpcionNivel_05.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_05.style.transition = "background-color 0.4s";
	tituloOpcionNivel_05.style.color = "var(--colorTextoTituloOpcionHover)"; /* Mantiene el mismo color cuando el mouse estÃ¡ sobre el botÃ³n */
}

function verMasMouseOutOpcionNivel_05() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-05");
	var panelListaOpcionesNivel_06 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-05" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-06" */
	var imagenOpcionNivel_05 = this.querySelector(".imagen-opcion-nivel-05");
	var tituloOpcionNivel_05 = this.querySelector(".titulo-opcion-nivel-05");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_05 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-05");
		var imagenBotonVerMasOpcionNivel_05 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-05");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_05.style.color = "var(--colorTextoBotonVerMas)";
	}
	if ( panelListaOpcionesNivel_06 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_05.firstElementChild.src = "images/plus_icon.svg";
		}
		imagenOpcionNivel_05.firstElementChild.src = "images/noun_add_18981_negro.svg";
	} else {
		/* Si el mouse NO estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color rojo, si estÃ¡ abierto debe aparecer el signo menos de color rojo */
		if ( panelListaOpcionesNivel_06.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_05.firstElementChild.src = "images/noun_Minus_18952_rojo.svg";
				textoBotonVerMasOpcionNivel_05.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_05.firstElementChild.src = "images/noun_Minus_18952_negro.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_05.firstElementChild.src = "images/plus_icon.svg";
				textoBotonVerMasOpcionNivel_05.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_05.firstElementChild.src = "images/noun_add_18981_negro.svg";
		}
	}
	imagenOpcionNivel_05.style.marginLeft = "31px";
	imagenOpcionNivel_05.style.backgroundColor = "var(--colorBackgroundBotonTablaContenido)";
	imagenOpcionNivel_05.style.borderColor = "var(--colorBordeBotonTablaContenido)";
	imagenOpcionNivel_05.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_05.style.transition = "background-color 0.4s";
	tituloOpcionNivel_05.style.color = "var(--colorTextoTituloOpcion)";
}	

function verMasMouseOverOpcionNivel_06() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-06");
	var panelListaOpcionesNivel_07 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-06" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-07" */
	var imagenOpcionNivel_06 = this.querySelector(".imagen-opcion-nivel-06");
	var tituloOpcionNivel_06 = this.querySelector(".titulo-opcion-nivel-06");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_06 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-06");
		var imagenBotonVerMasOpcionNivel_06 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-06");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_06.style.color = "var(--colorTextoBotonVerMasHover)";
	}
	if ( panelListaOpcionesNivel_07 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_06.firstElementChild.src = "images/Plus Blanco.svg";
		}
		imagenOpcionNivel_06.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	} else {
		/* Si el mouse estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color blanco, si estÃ¡ abierto debe aparecer el signo menos de color blanco */
		if ( panelListaOpcionesNivel_07.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_06.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
				textoBotonVerMasOpcionNivel_06.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_06.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_06.firstElementChild.src = "images/Plus Blanco.svg";
				textoBotonVerMasOpcionNivel_06.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_06.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		}
	}
	imagenOpcionNivel_06.style.marginLeft = "26px";
	imagenOpcionNivel_06.style.backgroundColor = "var(--colorBackgroundBotonTablaContenidoHover)";
	imagenOpcionNivel_06.style.borderColor = "var(--colorBordeBotonTablaContenidoHover)";
	imagenOpcionNivel_06.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_06.style.transition = "background-color 0.4s";
	tituloOpcionNivel_06.style.color = "var(--colorTextoTituloOpcionHover)"; /* Mantiene el mismo color cuando el mouse estÃ¡ sobre el botÃ³n */
}

function verMasMouseOutOpcionNivel_06() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-06");
	var panelListaOpcionesNivel_07 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-06" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-07" */
	var imagenOpcionNivel_06 = this.querySelector(".imagen-opcion-nivel-06");
	var tituloOpcionNivel_06 = this.querySelector(".titulo-opcion-nivel-06");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_06 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-06");
		var imagenBotonVerMasOpcionNivel_06 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-06");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_06.style.color = "var(--colorTextoBotonVerMas)";
	}
	if ( panelListaOpcionesNivel_07 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_06.firstElementChild.src = "images/plus_icon.svg";
		}
		imagenOpcionNivel_06.firstElementChild.src = "images/noun_add_18981_negro.svg";
	} else {
		/* Si el mouse NO estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color rojo, si estÃ¡ abierto debe aparecer el signo menos de color rojo */
		if ( panelListaOpcionesNivel_07.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_06.firstElementChild.src = "images/noun_Minus_18952_rojo.svg";
				textoBotonVerMasOpcionNivel_06.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_06.firstElementChild.src = "images/noun_Minus_18952_negro.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_06.firstElementChild.src = "images/plus_icon.svg";
				textoBotonVerMasOpcionNivel_06.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_06.firstElementChild.src = "images/noun_add_18981_negro.svg";
		}
	}
	imagenOpcionNivel_06.style.marginLeft = "31px";
	imagenOpcionNivel_06.style.backgroundColor = "var(--colorBackgroundBotonTablaContenido)";
	imagenOpcionNivel_06.style.borderColor = "var(--colorBordeBotonTablaContenido)";
	imagenOpcionNivel_06.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_06.style.transition = "background-color 0.4s";
	tituloOpcionNivel_06.style.color = "var(--colorTextoTituloOpcion)";
}	

function verMasMouseOverOpcionNivel_07() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-07");
	var panelListaOpcionesNivel_08 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-07" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-08" */
	var imagenOpcionNivel_07 = this.querySelector(".imagen-opcion-nivel-07");
	var tituloOpcionNivel_07 = this.querySelector(".titulo-opcion-nivel-07");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_07 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-07");
		var imagenBotonVerMasOpcionNivel_07 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-07");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_07.style.color = "var(--colorTextoBotonVerMasHover)";
	}
	if ( panelListaOpcionesNivel_08 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_07.firstElementChild.src = "images/Plus Blanco.svg";
		}
		imagenOpcionNivel_07.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	} else {
		/* Si el mouse estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color blanco, si estÃ¡ abierto debe aparecer el signo menos de color blanco */
		if ( panelListaOpcionesNivel_08.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_07.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
				textoBotonVerMasOpcionNivel_07.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_07.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_07.firstElementChild.src = "images/Plus Blanco.svg";
				textoBotonVerMasOpcionNivel_07.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_07.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		}
	}
	imagenOpcionNivel_07.style.marginLeft = "26px";
	imagenOpcionNivel_07.style.backgroundColor = "var(--colorBackgroundBotonTablaContenidoHover)";
	imagenOpcionNivel_07.style.borderColor = "var(--colorBordeBotonTablaContenidoHover)";
	imagenOpcionNivel_07.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_07.style.transition = "background-color 0.4s";
	tituloOpcionNivel_07.style.color = "var(--colorTextoTituloOpcionHover)"; /* Mantiene el mismo color cuando el mouse estÃ¡ sobre el botÃ³n */
}

function verMasMouseOutOpcionNivel_07() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-07");
	var panelListaOpcionesNivel_08 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-07" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-08" */
	var imagenOpcionNivel_07 = this.querySelector(".imagen-opcion-nivel-07");
	var tituloOpcionNivel_07 = this.querySelector(".titulo-opcion-nivel-07");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_07 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-07");
		var imagenBotonVerMasOpcionNivel_07 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-07");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_07.style.color = "var(--colorTextoBotonVerMas)";
	}
	if ( panelListaOpcionesNivel_08 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_07.firstElementChild.src = "images/plus_icon.svg";
		}
		imagenOpcionNivel_07.firstElementChild.src = "images/noun_add_18981_negro.svg";
	} else {
		/* Si el mouse NO estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color rojo, si estÃ¡ abierto debe aparecer el signo menos de color rojo */
		if ( panelListaOpcionesNivel_08.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_07.firstElementChild.src = "images/noun_Minus_18952_rojo.svg";
				textoBotonVerMasOpcionNivel_07.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_07.firstElementChild.src = "images/noun_Minus_18952_negro.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_07.firstElementChild.src = "images/plus_icon.svg";
				textoBotonVerMasOpcionNivel_07.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_07.firstElementChild.src = "images/noun_add_18981_negro.svg";
		}
	}
	imagenOpcionNivel_07.style.marginLeft = "31px";
	imagenOpcionNivel_07.style.backgroundColor = "var(--colorBackgroundBotonTablaContenido)";
	imagenOpcionNivel_07.style.borderColor = "var(--colorBordeBotonTablaContenido)";
	imagenOpcionNivel_07.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_07.style.transition = "background-color 0.4s";
	tituloOpcionNivel_07.style.color = "var(--colorTextoTituloOpcion)";
}	

function verMasMouseOverOpcionNivel_08() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-08");
	var panelListaOpcionesNivel_09 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-08" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-09" */
	var imagenOpcionNivel_08 = this.querySelector(".imagen-opcion-nivel-08");
	var tituloOpcionNivel_08 = this.querySelector(".titulo-opcion-nivel-08");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_08 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-08");
		var imagenBotonVerMasOpcionNivel_08 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-08");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMasHover)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMasHover)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_08.style.color = "var(--colorTextoBotonVerMasHover)";
	}
	if ( panelListaOpcionesNivel_09 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_08.firstElementChild.src = "images/Plus Blanco.svg";
		}
		imagenOpcionNivel_08.firstElementChild.src = "images/noun_add_18981_blanco.svg";
	} else {
		/* Si el mouse estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color blanco, si estÃ¡ abierto debe aparecer el signo menos de color blanco */
		if ( panelListaOpcionesNivel_09.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_08.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
				textoBotonVerMasOpcionNivel_08.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_08.firstElementChild.src = "images/noun_Minus_18952_blanco.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_08.firstElementChild.src = "images/Plus Blanco.svg";
				textoBotonVerMasOpcionNivel_08.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_08.firstElementChild.src = "images/noun_add_18981_blanco.svg";
		}
	}
	imagenOpcionNivel_08.style.marginLeft = "26px";
	imagenOpcionNivel_08.style.backgroundColor = "var(--colorBackgroundBotonTablaContenidoHover)";
	imagenOpcionNivel_08.style.borderColor = "var(--colorBordeBotonTablaContenidoHover)";
	imagenOpcionNivel_08.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_08.style.transition = "background-color 0.4s";
	tituloOpcionNivel_08.style.color = "var(--colorTextoTituloOpcionHover)"; /* Mantiene el mismo color cuando el mouse estÃ¡ sobre el botÃ³n */
}

function verMasMouseOutOpcionNivel_08() {
	var panelBotonVerMas = this.querySelector(".ver-mas-seccion-documento-nivel-08");
	var panelListaOpcionesNivel_09 = this.parentElement.nextElementSibling; /* parentElement queda apuntando al div con la class "contenedor-opcion-nivel-08" */
																			/* nextElementSibling queda apuntando al div con la class "panel-lista-opciones-nivel-09" */
	var imagenOpcionNivel_08 = this.querySelector(".imagen-opcion-nivel-08");
	var tituloOpcionNivel_08 = this.querySelector(".titulo-opcion-nivel-08");
	if ( panelBotonVerMas !== null ) {
		var textoBotonVerMasOpcionNivel_08 = panelBotonVerMas.querySelector(".texto-ver-mas-seccion-documento-nivel-08");
		var imagenBotonVerMasOpcionNivel_08 = panelBotonVerMas.querySelector(".contenedor-ver-mas-seccion-documento-nivel-08");
		panelBotonVerMas.style.backgroundColor = "var(--colorBackgroundBotonVerMas)";
		panelBotonVerMas.style.border = "1px solid var(--colorBordeBotonVerMas)";
		panelBotonVerMas.style.WebkitTransition = "background-color 0.4s";
		panelBotonVerMas.style.transition = "background-color 0.4s";
		textoBotonVerMasOpcionNivel_08.style.color = "var(--colorTextoBotonVerMas)";
	}
	if ( panelListaOpcionesNivel_09 == null ) {
		if ( panelBotonVerMas !== null ) {
			imagenBotonVerMasOpcionNivel_08.firstElementChild.src = "images/plus_icon.svg";
		}
		imagenOpcionNivel_08.firstElementChild.src = "images/noun_add_18981_negro.svg";
	} else {
		/* Si el mouse NO estÃ¡ sobre el botÃ³n, es necesario revisar si el div con la class "panel-lista-entidades" estÃ¡ abierto o cerrado */
		/* Si estÃ¡ cerrado, debe aparecer el signo mÃ¡s de color rojo, si estÃ¡ abierto debe aparecer el signo menos de color rojo */
		if ( panelListaOpcionesNivel_09.style.display === "block" ) {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_08.firstElementChild.src = "images/noun_Minus_18952_rojo.svg";
				textoBotonVerMasOpcionNivel_08.innerHTML = "VER MENOS";
			}
			imagenOpcionNivel_08.firstElementChild.src = "images/noun_Minus_18952_negro.svg";
		} else {
			if ( panelBotonVerMas !== null ) {
				imagenBotonVerMasOpcionNivel_08.firstElementChild.src = "images/plus_icon.svg";
				textoBotonVerMasOpcionNivel_08.innerHTML = "VER M&Aacute;S";
			}
			imagenOpcionNivel_08.firstElementChild.src = "images/noun_add_18981_negro.svg";
		}
	}
	imagenOpcionNivel_08.style.marginLeft = "31px";
	imagenOpcionNivel_08.style.backgroundColor = "var(--colorBackgroundBotonTablaContenido)";
	imagenOpcionNivel_08.style.borderColor = "var(--colorBordeBotonTablaContenido)";
	imagenOpcionNivel_08.style.WebkitTransition = "background-color 0.4s";
	imagenOpcionNivel_08.style.transition = "background-color 0.4s";
	tituloOpcionNivel_08.style.color = "var(--colorTextoTituloOpcion)";
}	

function verMasTablaContenidoAddListener() {
	var opcionNivel_01 = document.getElementsByClassName("grid-contenedor-opcion-nivel-01");
	var opcionSinBotonNivel_01 = document.getElementsByClassName("grid-contenedor-opcion-nivel-01-sin-boton");
	var opcionNivel_02 = document.getElementsByClassName("grid-contenedor-opcion-nivel-02");
	var opcionSinBotonNivel_02 = document.getElementsByClassName("grid-contenedor-opcion-nivel-02-sin-boton");
	var opcionNivel_03 = document.getElementsByClassName("grid-contenedor-opcion-nivel-03");
	var opcionSinBotonNivel_03 = document.getElementsByClassName("grid-contenedor-opcion-nivel-03-sin-boton");
	var opcionNivel_04 = document.getElementsByClassName("grid-contenedor-opcion-nivel-04");
	var opcionSinBotonNivel_04 = document.getElementsByClassName("grid-contenedor-opcion-nivel-04-sin-boton");
	var opcionNivel_05 = document.getElementsByClassName("grid-contenedor-opcion-nivel-05");
	var opcionSinBotonNivel_05 = document.getElementsByClassName("grid-contenedor-opcion-nivel-05-sin-boton");
	var opcionNivel_06 = document.getElementsByClassName("grid-contenedor-opcion-nivel-06");
	var opcionSinBotonNivel_06 = document.getElementsByClassName("grid-contenedor-opcion-nivel-06-sin-boton");
	var opcionNivel_07 = document.getElementsByClassName("grid-contenedor-opcion-nivel-07");
	var opcionSinBotonNivel_07 = document.getElementsByClassName("grid-contenedor-opcion-nivel-07-sin-boton");
	var opcionNivel_08 = document.getElementsByClassName("grid-contenedor-opcion-nivel-08");
	var opcionSinBotonNivel_08 = document.getElementsByClassName("grid-contenedor-opcion-nivel-08-sin-boton");
	var i;
	for (i = 0; i < opcionNivel_01.length; i++) {
		opcionNivel_01[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_01);
		opcionNivel_01[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_01);
	}
	for (i = 0; i < opcionSinBotonNivel_01.length; i++) {
		opcionSinBotonNivel_01[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_01);
		opcionSinBotonNivel_01[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_01);
	}
	for (i = 0; i < opcionNivel_02.length; i++) {
		opcionNivel_02[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_02);
		opcionNivel_02[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_02);
	}
	for (i = 0; i < opcionSinBotonNivel_02.length; i++) {
		opcionSinBotonNivel_02[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_02);
		opcionSinBotonNivel_02[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_02);
	}
	for (i = 0; i < opcionNivel_03.length; i++) {
		opcionNivel_03[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_03);
		opcionNivel_03[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_03);
	}
	for (i = 0; i < opcionSinBotonNivel_03.length; i++) {
		opcionSinBotonNivel_03[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_03);
		opcionSinBotonNivel_03[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_03);
	}
	for (i = 0; i < opcionNivel_04.length; i++) {
		opcionNivel_04[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_04);
		opcionNivel_04[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_04);
	}
	for (i = 0; i < opcionSinBotonNivel_04.length; i++) {
		opcionSinBotonNivel_04[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_04);
		opcionSinBotonNivel_04[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_04);
	}
	for (i = 0; i < opcionNivel_05.length; i++) {
		opcionNivel_05[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_05);
		opcionNivel_05[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_05);
	}
	for (i = 0; i < opcionSinBotonNivel_05.length; i++) {
		opcionSinBotonNivel_05[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_05);
		opcionSinBotonNivel_05[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_05);
	}
	for (i = 0; i < opcionNivel_06.length; i++) {
		opcionNivel_06[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_06);
		opcionNivel_06[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_06);
	}
	for (i = 0; i < opcionSinBotonNivel_06.length; i++) {
		opcionSinBotonNivel_06[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_06);
		opcionSinBotonNivel_06[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_06);
	}
	for (i = 0; i < opcionNivel_07.length; i++) {
		opcionNivel_07[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_07);
		opcionNivel_07[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_07);
	}
	for (i = 0; i < opcionSinBotonNivel_07.length; i++) {
		opcionSinBotonNivel_07[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_07);
		opcionSinBotonNivel_07[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_07);
	}
	for (i = 0; i < opcionNivel_08.length; i++) {
		opcionNivel_08[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_08);
		opcionNivel_08[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_08);
	}
	for (i = 0; i < opcionSinBotonNivel_08.length; i++) {
		opcionSinBotonNivel_08[i].addEventListener("mouseover", verMasMouseOverOpcionNivel_08);
		opcionSinBotonNivel_08[i].addEventListener("mouseout", verMasMouseOutOpcionNivel_08);
	}
}
