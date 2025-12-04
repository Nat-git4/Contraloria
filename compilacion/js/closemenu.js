/* Cierra el menú vertical onresize */
function closeMenu() {
	var x = document.getElementById("miMenu-superior");
	if (x.style.display === "block") {
		x.className = "menu-sin-dropdown";
		x.style.display = "none";
   }
}
