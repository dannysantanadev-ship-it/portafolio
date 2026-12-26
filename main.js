const menuBtn = document.getElementById("menu-btn");
const menu = document.getElementById("menu");

// Open or close the menu on phones
menuBtn.addEventListener("click", () => {
  const isOpen = menu.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});

// Close the menu after choosing a link
menu.addEventListener("click", () => {
  menu.classList.remove("open");
  menuBtn.setAttribute("aria-expanded", false);
});

// Show the current year in the footer
document.getElementById("year").textContent = new Date().getFullYear();