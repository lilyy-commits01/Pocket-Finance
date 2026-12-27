// Keep the menu logic tiny so a beginner can read it.
var menuButton = document.querySelector(".menu-button");
var mainNav = document.querySelector(".main-nav");
var menuLabel = menuButton ? menuButton.querySelector(".sr-only") : null;

if (menuButton && mainNav) {
  menuButton.addEventListener("click", function () {
    var isOpen = mainNav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
    if (menuLabel) {
      menuLabel.textContent = isOpen ? "Fermer le menu" : "Ouvrir le menu";
    }
  });
}
