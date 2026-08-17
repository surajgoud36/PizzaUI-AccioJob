const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("navbar");

hamburger.addEventListener("click", () => {
    // Get the boolean value using the below expression
  const isOpen = hamburger.getAttribute("aria-expanded") === "true";
  hamburger.setAttribute("aria-expanded", !isOpen);
  hamburger.setAttribute(
    "aria-label",
    isOpen ? "Open navigation menu" : "Close navigation menu",
  );
  nav.classList.toggle("active");
  console.log(nav.classList);
});
