/* Reemplaza <a href="#..."> */ 

function activaDesactivaCVJAs(callback) { // function offProgressActivaDesactiva() es el callback
	var imagenBoton = document.getElementById("texto-boton-anotaciones");
	var texto = document.getElementsByClassName("contenedor-boton-anotaciones")[0];
	var caja_vja_encabezado_c = document.getElementsByClassName("caja_vja_encabezado_c");
	var caja_vja_encabezado = document.getElementsByClassName("caja_vja_encabezado");
	var caja_vja_c = document.getElementsByClassName("caja_vja_c");
	var caja_vja_v = document.getElementsByClassName("caja_vja_v");
	var caja_vja_la = document.getElementsByClassName("caja_vja_la");
	var i;
	
	/* Activa timer */
	document.body.classList.add('busy-cursor');
	
	/* Cierra las cajas que podrían estar abiertas */
	if ( caja_vja_c.length !== 0 ) {
		for (i = 0; i < caja_vja_c.length; i++) {
			if ( caja_vja_c[i].style.display !== "none" ) {
				caja_vja_c[i].style.display = "none";
			}
		}
	}
		
	if ( caja_vja_v.length !== 0 ) {
		for (i = 0; i < caja_vja_v.length; i++) {
			if ( caja_vja_v[i].style.display !== "none" ) {
				caja_vja_v[i].style.display = "none";
			}
		}
	}
		
	if ( caja_vja_la.length !== 0 ) {
		for (i = 0; i < caja_vja_la.length; i++) {
			if ( caja_vja_la[i].style.display !== "none" ) {
				caja_vja_la[i].style.display = "none";
			}
		}
	}
		
	if ( caja_vja_encabezado_c.length !== 0 ) {
		for (i = 0; i < caja_vja_encabezado_c.length; i++) {
			if ( caja_vja_encabezado_c[i].style.display !== "none" ) {
				caja_vja_encabezado_c[i].style.display = "none";
			}
			else {
				caja_vja_encabezado_c[i].style.display = "inline-flex";
			}
		}
	}
		
	/* Oculta los encabezados */
	if ( caja_vja_encabezado.length !== 0 ) {
		for (i = 0; i < caja_vja_encabezado.length; i++) {
			if ( caja_vja_encabezado[i].style.display !== "none" ) {
				caja_vja_encabezado[i].style.display = "none";
			}
			else {
				caja_vja_encabezado[i].style.display = "inline-flex";
			}
		}
	}
		
	/* Oculta las flechas hacia arriba */
	var imagenesIrArriba = document.getElementsByClassName("ir-arriba");
	if ( imagenesIrArriba.length !== 0 ) {
		for (i = 0; i < imagenesIrArriba.length; i++) {
			if ( imagenesIrArriba[i].style.display !== "none" ) {
				imagenesIrArriba[i].style.display = "none";
			}
			else {
				imagenesIrArriba[i].style.display = "inline-flex";
			}
		}
	}
	
	if ( texto.innerText == "Ocultar anotaciones" ) {
		texto.innerHTML = "Mostrar anotaciones"
	} else {
		texto.innerHTML = "Ocultar anotaciones"
	}
		
	/* Desactiva el timer */
	callback();
}		

function offProgressActivaDesactiva() { // Llamada como callback por function activaDesactivaCVJAs(callback)
	document.body.classList.remove('busy-cursor');
}

