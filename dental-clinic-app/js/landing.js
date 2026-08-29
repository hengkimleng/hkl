/* landing.js — small interactive bits for index.html */

document.addEventListener("DOMContentLoaded", () => {
  // Cosmetic tab switch on the hero mock panel (OPD / IPD / Dental Visit)
  const tabs = document.querySelectorAll(".mock-tab");
  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
    });
  });

  // Smooth scroll for in-page anchor links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
});
