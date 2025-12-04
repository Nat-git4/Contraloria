function botonReducirFontSizeInferiorMouseOver() {
	var panel = this;
	var imagenBoton = document.getElementById("texto-boton-font-menos-sencillo-inferior");
	panel.style.backgroundColor = "#4d4d4d"; /* Color colorGrisOscuro */
	panel.style.border = "1px solid #4d4d4d"; /* Color colorGrisOscuro */
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	imagenBoton.src = "astrea/images/noun_Decrease_Font_Size_65985_blanco.svg";
}

function botonReducirFontSizeInferiorMouseOut() {
	var panel = this;
	var imagenBoton = document.getElementById("texto-boton-font-menos-sencillo-inferior");
	panel.style.backgroundColor = "#f5f8fa"; /* Color fondoBotonSencillo */
	panel.style.border = "1px solid #d5d8db"; /* Color bordeGris */
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	imagenBoton.src = "astrea/images/noun_Decrease_Font_Size_65985_negro.svg";
}	

function botonReducirFontSizeInferiorMouseAddListener() {
	var botonReducirFontSize = document.getElementsByClassName("boton-font-menos-sencillo-inferior")[0];
	botonReducirFontSize.addEventListener("mouseover", botonReducirFontSizeInferiorMouseOver);
	botonReducirFontSize.addEventListener("mouseout", botonReducirFontSizeInferiorMouseOut);
}


/* functions boton tamaño normal letra */

function botonNormalFontSizeInferiorMouseOver() {
	var panel = this;
	var imagenBoton = document.getElementById("texto-boton-font-normal-sencillo-inferior");
	panel.style.backgroundColor = "#4d4d4d"; /* Color colorGrisOscuro */
	panel.style.border = "1px solid #4d4d4d"; /* Color colorGrisOscuro */
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	imagenBoton.src = "astrea/images/noun_text_45364_blanco.svg";
}

function botonNormalFontSizeInferiorMouseOut() {
	var panel = this;
	var imagenBoton = document.getElementById("texto-boton-font-normal-sencillo-inferior");
	panel.style.backgroundColor = "#f5f8fa"; /* Color fondoBotonSencillo */
	panel.style.border = "1px solid #d5d8db"; /* Color bordeGris */
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	imagenBoton.src = "astrea/images/noun_text_45364_negro.svg";
}	

function botonNormalFontSizeInferiorMouseAddListener() {
	var botonNormalFontSize = document.getElementsByClassName("boton-font-normal-sencillo-inferior")[0];
	botonNormalFontSize.addEventListener("mouseover", botonNormalFontSizeInferiorMouseOver);
	botonNormalFontSize.addEventListener("mouseout", botonNormalFontSizeInferiorMouseOut);
}


/* functions boton aumentar tamaño letra */

function botonAumentarFontSizeInferiorMouseOver() {
	var panel = this;
	var imagenBoton = document.getElementById("texto-boton-font-mas-sencillo-inferior");
	panel.style.backgroundColor = "#4d4d4d"; /* Color colorGrisOscuro */
	panel.style.border = "1px solid #4d4d4d"; /* Color colorGrisOscuro */
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	imagenBoton.src = "astrea/images/noun_Increase_Font_Size_65988_blanco.svg";
}

function botonAumentarFontSizeInferiorMouseOut() {
	var panel = this;
	var imagenBoton = document.getElementById("texto-boton-font-mas-sencillo-inferior");
	panel.style.backgroundColor = "#f5f8fa"; /* Color fondoBotonSencillo */
	panel.style.border = "1px solid #d5d8db"; /* Color bordeGris */
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	imagenBoton.src = "astrea/images/noun_Increase_Font_Size_65988_negro.svg";
}	

function botonAumentarFontSizeInferiorMouseAddListener() {
	var botonAumentarFontSize = document.getElementsByClassName("boton-font-mas-sencillo-inferior")[0];
	botonAumentarFontSize.addEventListener("mouseover", botonAumentarFontSizeInferiorMouseOver);
	botonAumentarFontSize.addEventListener("mouseout", botonAumentarFontSizeInferiorMouseOut);
}


/* functions boton ir arriba */

function botonIrArribaMouseOver() {
	var panel = this;
	var texto = panel.querySelector(".texto-boton-ir-arriba");
	var imagenBoton = document.getElementById("texto-boton-ir-arriba");
	panel.style.backgroundColor = "#4d4d4d"; /* Color colorGrisOscuro */
	panel.style.border = "1px solid #4d4d4d"; /* Color colorGrisOscuro */
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	texto.style.color = "#ffffff"; /* color blanco */
	imagenBoton.src = "astrea/images/noun_Arrow_Up_3137361_blanco.svg";
}

function botonIrArribaMouseOut() {
	var panel = this;
	var texto = panel.querySelector(".texto-boton-ir-arriba");
	var imagenBoton = document.getElementById("texto-boton-ir-arriba");
	panel.style.backgroundColor = "#f5f8fa"; /* Color fondoBotonSencillo */
	panel.style.border = "1px solid #d5d8db"; /* Color bordeGris */
	panel.style.WebkitTransition = "background-color 0.4s";
	panel.style.transition = "background-color 0.4s";
	texto.style.color = "#343536"; /* color casi negro */
	imagenBoton.src = "astrea/images/noun_Arrow_Up_3137361_negro.svg";
}	

function botonIrArribaMouseAddListener() {
	var botonIrArriba = document.getElementsByClassName("boton-ir-arriba")[0];
	botonIrArriba.addEventListener("mouseover", botonIrArribaMouseOver);
	botonIrArriba.addEventListener("mouseout", botonIrArribaMouseOut);
}


