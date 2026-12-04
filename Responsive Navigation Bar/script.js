const menuBtn = document.querySelector(".menu-btn");
const navMenu = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links a");

// open and close the mobile menu
menuBtn.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

// highlight the clicked link and close the menu
links.forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelector(".nav-links a.active").classList.remove("active");
    link.classList.add("active");
    navMenu.classList.remove("show");
  });
});