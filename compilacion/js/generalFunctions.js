function descargar() {
    var url = window.location.pathname;
    var filename = url.substring(url.lastIndexOf('/')+1);
    location.href = '/docs/pdf/' + filename.replace('htm','pdf');
}

// When the user clicks on the button, scroll to the top of the document
function topFunction() {
  document.body.scrollTop = 0;
  document.documentElement.scrollTop = 0;
}
