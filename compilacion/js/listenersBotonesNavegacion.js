/* functions boton ayuda */

function botonAyudaMouseOver() {
	var panel = this;
	var texto = panel.querySelector(".texto-boton-ayuda");
	var imagenBoton = document.getElementById("texto-boton-ayuda");
	panel.style.backgroundColor = "var(--colorBackgroundBotonCompuestoHover)"; 
	panel.style.border = "1px solid var(--colorBordeBotonCompuestoHover)"; 
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	texto.style.color = "var(--colorTextoBotonCompuestoHover)";
	imagenBoton.src = "images/noun-video-tutorial-4116325-0A719A.svg";
}

function botonAyudaMouseOut() {
	var panel = this;
	var texto = panel.querySelector(".texto-boton-ayuda");
	var imagenBoton = document.getElementById("texto-boton-ayuda");
	panel.style.backgroundColor = "var(--colorBackgroundBotonCompuesto)"; 
	panel.style.border = "1px solid var(--colorBordeBotonCompuesto)"; 
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	texto.style.color = "var(--colorTextoBotonCompuesto)"; 
	imagenBoton.src = "images/noun-video-tutorial-4116325-7CB927.svg";
}	

function botonAyudaMouseAddListener() {
	var botonAyuda = document.getElementsByClassName("boton-ayuda")[0];
	if ( botonAyuda ) {
		botonAyuda.addEventListener("mouseover", botonAyudaMouseOver);
		botonAyuda.addEventListener("mouseout", botonAyudaMouseOut);
	}
}


/* functions boton ayuda-manual */

function botonAyudaManualMouseOver() {
	var panel = this;
	var texto = panel.querySelector(".texto-boton-ayuda-manual");
	var imagenBoton = document.getElementById("texto-boton-ayuda-manual");
	panel.style.backgroundColor = "var(--colorBackgroundBotonCompuestoHover)"; 
	panel.style.border = "1px solid var(--colorBordeBotonCompuestoHover)"; 
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	texto.style.color = "var(--colorTextoBotonCompuestoHover)";
	imagenBoton.src = "images/noun-help-545617-0A719A.svg";
}

function botonAyudaManualMouseOut() {
	var panel = this;
	var texto = panel.querySelector(".texto-boton-ayuda-manual");
	var imagenBoton = document.getElementById("texto-boton-ayuda-manual");
	panel.style.backgroundColor = "var(--colorBackgroundBotonCompuesto)"; 
	panel.style.border = "1px solid var(--colorBordeBotonCompuesto)"; 
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	texto.style.color = "var(--colorTextoBotonCompuesto)"; 
	imagenBoton.src = "images/noun-help-545617-7CB927.svg";
}	

function botonAyudaManualMouseAddListener() {
	var botonAyudaManual = document.getElementsByClassName("boton-ayuda-manual")[0];
	if ( botonAyudaManual ) {
		botonAyudaManual.addEventListener("mouseover", botonAyudaManualMouseOver);
		botonAyudaManual.addEventListener("mouseout", botonAyudaManualMouseOut);
	}
}
