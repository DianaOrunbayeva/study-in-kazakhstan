// Mobile menu: show or hide the navigation when the "Menu" button is pressed.
const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuButton.addEventListener("click", function () {
    nav.classList.toggle("open");

    // Tell screen readers whether the menu is open
    const isOpen = nav.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
});
