const toggleBtn = document.querySelector(".menu-toggle");
const closeBtn = document.querySelector(".close-menu");
const links = document.querySelector("header.flex .links");

toggleBtn.addEventListener("click", () => {
  links.classList.add("active");
});

closeBtn.addEventListener("click", () => {
  links.classList.remove("active");
});
