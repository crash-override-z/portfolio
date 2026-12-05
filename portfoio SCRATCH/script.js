/*dark mode toggle script.js*/
const themeToggle = document.querySelector("#theme-toggle");
const themeIcon = document.querySelector("#theme-icon");

themeToggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-bs-theme") === "dark";
  const theme = isDark ? "light" : "dark";

  document.documentElement.setAttribute("data-bs-theme", theme);
  themeIcon.classList.toggle("bi-sun", !isDark);
  themeIcon.classList.toggle("bi-moon-stars", isDark);

  const label = isDark ? "Switch to dark mode" : "Switch to light mode";
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
});