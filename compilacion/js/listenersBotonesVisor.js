/* functions boton anotaciones */

function activaDesactivaCVJAsMouseOver() {
	var panel = this;
	var texto = panel.querySelector(".contenedor-boton-anotaciones");

	panel.style.backgroundColor = "var(--colorBackgroundBotonAnotacionesHover)"
	panel.style.border = "var(--botonVisorCompuestoBorderWidth) solid var(--colorBordeBotonVisorCompuestoHover)";

	texto.style.color = "var(--colorTextoBotonVisorCompuestoHover)";
	texto.style.textDecoration = "underline";
	
}

function activaDesactivaCVJAsMouseOut() {
	var panel = this;
	var texto = panel.querySelector(".contenedor-boton-anotaciones");

	panel.style.backgroundColor = "var(--colorBackgroundBotonAnotaciones)"
	panel.style.border = "var(--botonVisorCompuestoBorderWidth) solid var(--colorBordeBotonVisorCompuesto)";

	texto.style.color = "var(--colorTextoBotonVisorCompuesto)";
	texto.style.textDecoration = "none";
}	

function activaDesactivaCVJAsAddListener() {
	var botonactivaDesactivaCVJAs = document.getElementsByClassName("boton-anotaciones")[0];
	if ( botonactivaDesactivaCVJAs !== null ) {
		botonactivaDesactivaCVJAs.addEventListener("mouseover", activaDesactivaCVJAsMouseOver);
		botonactivaDesactivaCVJAs.addEventListener("mouseout", activaDesactivaCVJAsMouseOut);
	}
}


/* functions boton SUIN */

function botonSUINMouseOver() {
	var panel = this;
	var imagenBoton = document.getElementById("imagen-boton-suin");

	panel.style.backgroundColor = "var(--colorBackgroundBotonSUINJuriscolHover)"; 
	panel.style.border = "1px solid var(--colorBordeBotonSUINJuriscolHover)"; 

	imagenBoton.src = iconoSUINJuriscolHover;
}

function botonSUINMouseOut() {
	var panel = this;
	var imagenBoton = document.getElementById("imagen-boton-suin");

	panel.style.backgroundColor = "var(--colorBackgroundBotonSUINJuriscol)"; 
	panel.style.border = "1px solid var(--colorBordeBotonSUINJuriscol)";

	imagenBoton.src = iconoSUINJuriscol;
}	

function botonSUINMouseAddListener() { /* Ejecutado desde navegacionFunction(), definida en navegacionFunctionVisor.js */
									   /* navegacionFunction() se ejecuta desde function docFunction(filename, event) */
	var botonSUIN = document.getElementsByClassName("boton-suin")[0];
	if ( botonSUIN ) {
		botonSUIN.addEventListener("mouseover", botonSUINMouseOver);
		botonSUIN.addEventListener("mouseout", botonSUINMouseOut);
	}
}


/* functions boton ayuda */

function botonAyudaMouseOver() {
	var panel = this;
	var imagenBoton = document.getElementById("texto-boton-ayuda-sencillo");

	panel.style.backgroundColor = "var(--colorBackgroundBotonVisorSencilloHover)"; 
	panel.style.border = "var(--botonVisorSencilloBorderWidth) solid var(--colorBordeBotonVisorSencilloHover)"; 

	imagenBoton.src = iconoAyudaHover;
}

function botonAyudaMouseOut() {
	var panel = this;
	var imagenBoton = document.getElementById("texto-boton-ayuda-sencillo");

	panel.style.backgroundColor = "var(--colorBackgroundBotonVisorSencillo)"; 
	panel.style.border = "var(--botonVisorSencilloBorderWidth) solid var(--colorBordeBotonVisorSencillo)"; 

	imagenBoton.src = iconoAyuda;
}	

function botonAyudaMouseAddListener() {
	var botonAyuda = document.getElementsByClassName("boton-ayuda-sencillo")[0];
	if ( botonAyuda !== null ) {
		botonAyuda.addEventListener("mouseover", botonAyudaMouseOver);
		botonAyuda.addEventListener("mouseout", botonAyudaMouseOut);
	}
}


/* functions boton download */

function botonDownloadMouseOver() {
	var panel = this;
	var imagenBoton = document.getElementById("texto-boton-download-sencillo");

	panel.style.backgroundColor = "var(--colorBackgroundBotonVisorSencilloHover)"; 
	panel.style.border = "var(--botonVisorSencilloBorderWidth) solid var(--colorBordeBotonVisorSencilloHover)"; 

	imagenBoton.src = iconoDescargarHover;
}

function botonDownloadMouseOut() {
	var panel = this;
	var imagenBoton = document.getElementById("texto-boton-download-sencillo");

	panel.style.backgroundColor = "var(--colorBackgroundBotonVisorSencillo)"; 
	panel.style.border = "var(--botonVisorSencilloBorderWidth) solid var(--colorBordeBotonVisorSencillo)"; 

	imagenBoton.src = iconoDescargar;
}	

function botonDownloadMouseAddListener() {
	var botonDownload = document.getElementsByClassName("boton-download-sencillo")[0];
	if ( botonDownload !== null ) {
		botonDownload.addEventListener("mouseover", botonDownloadMouseOver);
		botonDownload.addEventListener("mouseout", botonDownloadMouseOut);
	}
}

