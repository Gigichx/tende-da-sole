// Tende da Sole — bozza. Script minimi: menu mobile, anno, avviso form.
(() => {
  "use strict";

  // Anno del copyright
  const year = document.querySelector("[data-year]");
  if (year) year.textContent = String(new Date().getFullYear());

  // Menu mobile
  const toggle = document.querySelector(".navtoggle");
  const nav = document.getElementById("nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      const label = toggle.querySelector(".visually-hidden");
      if (label) label.textContent = open ? "Chiudi il menu" : "Apri il menu";
    });

    nav.addEventListener("click", (event) => {
      if (event.target.closest("a")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.focus();
      }
    });
  }

  // Il form non ha ancora un backend: blocca l'invio e spiega perché.
  const form = document.querySelector("[data-draft-form]");
  const status = document.querySelector("[data-draft-status]");

  if (form) {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      if (!status) return;
      status.hidden = false;
      status.textContent =
        "Questa è una bozza: il form non invia ancora nulla. Scrivi a info@esempio.it o chiama il numero indicato.";
      status.focus?.();
    });
  }
})();
