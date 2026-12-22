// Site pessoal André Schuindt: menu mobile, FAQ exclusivo e ano do rodapé.
(function () {
  "use strict";

  var menuButton = document.querySelector(".menu-button");
  var nav = document.getElementById("menu-principal");

  if (menuButton && nav) {
    menuButton.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", open ? "true" : "false");
      menuButton.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        nav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menu");
      }
    });
  }

  // No FAQ, abrir uma pergunta fecha as outras.
  var faqs = document.querySelectorAll(".faq-list details");
  faqs.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (item.open) {
        faqs.forEach(function (other) {
          if (other !== item) other.open = false;
        });
      }
    });
  });

  var year = document.getElementById("ano");
  if (year) year.textContent = new Date().getFullYear();
})();
