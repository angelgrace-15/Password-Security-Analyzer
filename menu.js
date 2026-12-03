const menuButton = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

menuButton.addEventListener("click", function () {
  siteNav.classList.toggle("is-open");

  const menuIsOpen = siteNav.classList.contains("is-open");
  menuButton.setAttribute("aria-expanded", menuIsOpen);
});
