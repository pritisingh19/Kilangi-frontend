const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
});
const tabs = document.querySelectorAll(".bestseller-tabs .tab");
const cards = document.querySelectorAll(".bestseller-card");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    
    tabs.forEach(t => t.classList.remove("active"));
    tab.classList.add("active");

    const category = tab.dataset.category;

    cards.forEach(card => {
      card.style.display =
        card.dataset.category === category ? "block" : "none";
    });
  });
});
