$(document).ready(function(){
	var altura = $('.franja-migas').offset().top;
	
	$(window).on('scroll', function(){
		if ( $(window).scrollTop() > altura ){
			$('.franja-migas').addClass('franja-migas-fixed');
		} else {
			$('.franja-migas').removeClass('franja-migas-fixed');
		}
	});

});