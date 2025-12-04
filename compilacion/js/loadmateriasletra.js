function loadMateriasLetra(url, ext) {
	document.body.classList.add('busy-cursor');
	loadLetra(url + ext, showLetra, offProgress);
}
