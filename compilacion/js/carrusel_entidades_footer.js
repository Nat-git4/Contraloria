var current = 0;
var imagenes = new Array();
 
$(document).ready(function() {
    var numImages = 12;
    if (numImages <= 3) {
        $('.right-flecha-carrusel-entidades-asociadas').css('display', 'none');
        $('.left-flecha-carrusel-entidades-asociadas').css('display', 'none');
    }
 
    $('.left-flecha-carrusel-entidades-asociadas').on('click',function() {
        if (current > 0) {
            current = current - 1;
        } else {
            current = numImages - 3;
        }
 
        $(".carrusel-entidades-asociadas").animate({"left": -($('#entidad_'+current).position().left)}, 600);
 
        return false;
    });
 
    $('.left-flecha-carrusel-entidades-asociadas').on('hover', function() {
        $(this).css('opacity','0.5');
    }, function() {
        $(this).css('opacity','1');
    });
 
    $('.right-flecha-carrusel-entidades-asociadas').on('hover', function() {
        $(this).css('opacity','0.5');
    }, function() {
        $(this).css('opacity','1');
    });
 
    $('.right-flecha-carrusel-entidades-asociadas').on('click', function() {
        if (numImages > current + 3) {
            current = current+1;
        } else {
            current = 0;
        }
 
        $(".carrusel-entidades-asociadas").animate({"left": -($('#entidad_'+current).position().left)}, 600);
 
        return false;
    }); 
 });