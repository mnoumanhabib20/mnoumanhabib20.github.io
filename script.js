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

// Hidden shortcut: press and hold the NouVix logo for 4 seconds to open the admin page.
// Nothing changes on screen, a normal click still goes to the home page.
var logo = document.querySelector(".logo");
if (logo) {
  var holdTimer = null;   // counts the 4 seconds
  var opened = false;     // true once the admin page was opened by holding
  var byTouch = false;    // true when pressed with a finger or pen

  logo.addEventListener("pointerdown", function (e) {
    opened = false;
    byTouch = e.pointerType !== "mouse";
    clearTimeout(holdTimer);
    holdTimer = setTimeout(function () {
      opened = true;
      window.location.href = "admin.html";
    }, 4000);
  });

  ["pointerup", "pointerleave", "pointercancel"].forEach(function (name) {
    logo.addEventListener(name, function () { clearTimeout(holdTimer); });
  });

  logo.addEventListener("click", function (e) { if (opened) e.preventDefault(); });
  logo.addEventListener("dragstart", function (e) { e.preventDefault(); });
  // stops the phone's long-press menu from popping up on the logo
  logo.addEventListener("contextmenu", function (e) { if (byTouch) e.preventDefault(); });
  logo.style.webkitTouchCallout = "none";
  logo.style.webkitUserSelect = "none";
  logo.style.userSelect = "none";
}
