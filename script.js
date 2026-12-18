// script.js
// This is the ONLY JavaScript in the website.
// It makes the menu work on phones: pressing the 3-line button
// opens and closes the menu.

var button = document.getElementById("menu-btn"); // the 3-line button
var menu = document.getElementById("menu");       // the list of links

button.addEventListener("click", function () {
  menu.classList.toggle("open");                  // add or remove the word "open"
  button.setAttribute("aria-expanded", menu.classList.contains("open"));
});
