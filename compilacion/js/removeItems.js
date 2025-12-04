function removeItems(className) {
	var x = document.getElementsByClassName(className);
    while (x[0].firstChild) {
    	x[0].firstChild.remove();
	}
}
