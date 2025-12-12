const navToggle = document.querySelector(".nav-toggle");
const navList = document.querySelector("#nav-list");
const cartCountEl = document.querySelector("#cart-count");
let cartCount = 0;
if (navToggle) {
  navToggle.addEventListener("click", () => {
    const opened = navList.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", opened ? "true" : "false");
  });
}
document.querySelectorAll(".add-to-cart").forEach((btn) => {
  btn.addEventListener("click", () => {
    cartCount += 1;
    cartCountEl.textContent = String(cartCount);
  });
});

