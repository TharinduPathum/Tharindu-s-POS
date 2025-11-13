
$(document).ready(function () {
   
    $('.page').hide();
    $('#home-page').show();

    
    $('a.nav-link').on('click', function (event) {
        event.preventDefault();
        const targetPage = $(this).data('target');

        $('.page').hide();
        $('#' + targetPage).show();
    });
});
