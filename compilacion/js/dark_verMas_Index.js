function dark_verMas(x) {
	let tituloModulo = x.querySelector(".titulo-modulo");
	tituloModulo.style.color = "var(--colorTextoTituloModuloHover)";
	tituloModulo.style.textDecoration = "underline";
}

function normal_verMas(x) {
	let tituloModulo = x.querySelector(".titulo-modulo");
	tituloModulo.style.color = "var(--colorTextoTituloModulo)";
	tituloModulo.style.textDecoration = "none";
}
