/* ==========================================================================
   Ju Chou — Media Kit
   CONFIG centralizado (trocar contato aqui, não caçar pelo HTML) + menu
   mobile + reveal on scroll.
   ========================================================================== */

(function () {
  "use strict";

  /* ---------------- CONFIG ---------------- */
  // Ainda sem e-mail/telefone reais definidos (ver briefing.md, pendências).
  // Quando chegar, troca só aqui — todo [data-email]/[data-phone]/[data-ig-*]
  // da página é preenchido a partir daqui.

  var CONFIG = {
    email: "", // ex: "contato@juchoudaily.com" — vazio = mantém placeholder "[e-mail a definir]"
    phone: "", // ex: "5511999999999" — vazio = mantém placeholder "[WhatsApp a definir]"
    instagram: "juchoudaily"
  };

  document.querySelectorAll("[data-email]").forEach(function (el) {
    if (CONFIG.email) el.textContent = CONFIG.email;
  });
  document.querySelectorAll("[data-email-link]").forEach(function (el) {
    if (CONFIG.email) el.setAttribute("href", "mailto:" + CONFIG.email);
  });
  document.querySelectorAll("[data-phone]").forEach(function (el) {
    if (CONFIG.phone) el.textContent = "+" + CONFIG.phone;
  });
  document.querySelectorAll("[data-ig-handle]").forEach(function (el) {
    if (el.textContent.indexOf("@") === 0) el.textContent = "@" + CONFIG.instagram;
  });

  /* ---------------- Header: sombra ao rolar ---------------- */

  var header = document.getElementById("siteHeader");
  function updateHeader() {
    if (!header) return;
    if (window.scrollY > 40) header.classList.add("is-scrolled");
    else header.classList.remove("is-scrolled");
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  /* ---------------- Menu mobile (overlay full-screen) ---------------- */

  var navToggle = document.getElementById("navToggle");
  var navClose = document.getElementById("navClose");
  var navOverlay = document.getElementById("navOverlay");

  function openNav() {
    navOverlay.classList.add("is-open");
    navOverlay.setAttribute("aria-hidden", "false");
    navToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }
  function closeNav() {
    navOverlay.classList.remove("is-open");
    navOverlay.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }
  if (navToggle && navOverlay) {
    navToggle.addEventListener("click", openNav);
    navClose.addEventListener("click", closeNav);
    navOverlay.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeNav);
    });
  }

  /* ---------------- Reveal on scroll ---------------- */

  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    revealEls.forEach(function (el) {
      io.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }
})();
