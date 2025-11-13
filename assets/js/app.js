

function updateDateTime() {
  const now = new Date();

  const options = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  };

  const formattedDateTime = now.toLocaleString('en-US', options);


  const todayDateElem = document.getElementById('today-date');
  if (todayDateElem) {
    todayDateElem.textContent = formattedDateTime;
  }
}


updateDateTime();
setInterval(updateDateTime, 1000);

$(document).ready(function() {
  
  $(".page").hide();
  $("#home-page").show();

  
  $("a.nav-link").on("click", function () {
    const target = $(this).data("target");

  
    $(".page").hide();
    $("#" + target).fadeIn();

   
    $("a.nav-link").removeClass("active");
    $(this).addClass("active");
  });
});
