$(document).ready(function() {
  // Highlight active link based on current page
  const path = window.location.pathname.split("/").pop();
  $("nav ul li a").each(function() {
    if ($(this).attr("href") === path) {
      $(this).addClass("active");
    }
  });
});