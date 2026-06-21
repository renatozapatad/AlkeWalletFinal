$(document).ready(function() {

    $('#formLogin').submit(function(e) {
        e.preventDefault();
        
        if($('#email').val() !== "" && $('#password').val() !== "") {
            window.location.href = "menu.html";
        } else {
            $('#mensajeError').slideDown().delay(2000).slideUp();
        }
    });

    $('#formDeposito').submit(function(e) {
        e.preventDefault();
        $('#alertaDeposito').slideDown().delay(2000).slideUp();
        $('#montoDeposito').val('');
    });

    $('#formEnvio').submit(function(e) {
        e.preventDefault();
        $('#alertaEnvio').slideDown().delay(2000).slideUp();
        $('#contactoEnvio').val('');
        $('#montoEnvio').val('');
    });
});