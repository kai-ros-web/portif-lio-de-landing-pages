/* =========================================================
   PSICÓLOGA JÉSSICA FERREIRA — LANDING PAGE
   JavaScript puro (sem dependências externas)
   ========================================================= */

(function () {
  "use strict";

  /* -----------------------------------------------------------
     CONFIGURAÇÃO — edite aqui o número de WhatsApp e a mensagem
     Formato do número: código do país + DDD + número, só dígitos.
     Exemplo: "5519999999999" (Brasil, DDD 19)
     ----------------------------------------------------------- */
  var CONFIG = {
    whatsappNumber: "5519999999999",
    whatsappMessage: "Olá! Vi o site e gostaria de agendar minha sessão."
  };

  /* -----------------------------------------------------------
     1. LINKS DO WHATSAPP
     ----------------------------------------------------------- */
  function setupWhatsappLinks() {
    var url = "https://wa.me/" + CONFIG.whatsappNumber +
      "?text=" + encodeURIComponent(CONFIG.whatsappMessage);
    var links = document.querySelectorAll(".js-whatsapp-link");
    for (var i = 0; i < links.length; i++) {
      links[i].setAttribute("href", url);
      links[i].setAttribute("target", "_blank");
      links[i].setAttribute("rel", "noopener noreferrer");
    }
  }

  /* -----------------------------------------------------------
     2. ANO ATUAL NO RODAPÉ
     ----------------------------------------------------------- */
  function setupYear() {
    var el = document.getElementById("year");
    if (el) { el.textContent = new Date().getFullYear(); }
  }

  /* -----------------------------------------------------------
     3. ACORDEÃO (FAQ)
     ----------------------------------------------------------- */
  function setupAccordion() {
    var accordion = document.getElementById("accordion");
    if (!accordion) { return; }
    var items = accordion.querySelectorAll(".accordion__item");

    items.forEach(function (item) {
      var trigger = item.querySelector(".accordion__trigger");
      trigger.addEventListener("click", function () {
        var isOpen = item.classList.contains("is-open");

        items.forEach(function (other) {
          other.classList.remove("is-open");
          var t = other.querySelector(".accordion__trigger");
          if (t) { t.setAttribute("aria-expanded", "false"); }
        });

        if (!isOpen) {
          item.classList.add("is-open");
          trigger.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  /* -----------------------------------------------------------
     4. CARROSSEL DE DEPOIMENTOS
     ----------------------------------------------------------- */
  function setupCarousel() {
    var root = document.getElementById("carousel");
    if (!root) { return; }

    var track = root.querySelector(".carousel__track");
    var slides = root.querySelectorAll(".testimonial");
    var prevBtn = root.querySelector(".carousel__arrow--prev");
    var nextBtn = root.querySelector(".carousel__arrow--next");
    var dotsWrap = document.getElementById("carouselDots");

    if (!track || slides.length === 0) { return; }

    var current = 0;
    var total = slides.length;
    var autoplayId = null;
    var autoplayDelay = 6000;

    // cria os indicadores (dots)
    var dots = [];
    if (dotsWrap) {
      for (var i = 0; i < total; i++) {
        var dot = document.createElement("button");
        dot.type = "button";
        dot.setAttribute("aria-label", "Ir para depoimento " + (i + 1));
        (function (idx) {
          dot.addEventListener("click", function () { goTo(idx); restartAutoplay(); });
        })(i);
        dotsWrap.appendChild(dot);
        dots.push(dot);
      }
    }

    function update() {
      track.style.transform = "translateX(-" + (current * 100) + "%)";
      dots.forEach(function (d, idx) {
        d.classList.toggle("is-active", idx === current);
      });
    }

    function goTo(index) {
      current = (index + total) % total;
      update();
    }

    function next() { goTo(current + 1); }
    function prev() { goTo(current - 1); }

    if (nextBtn) { nextBtn.addEventListener("click", function () { next(); restartAutoplay(); }); }
    if (prevBtn) { prevBtn.addEventListener("click", function () { prev(); restartAutoplay(); }); }

    function startAutoplay() {
      autoplayId = window.setInterval(next, autoplayDelay);
    }
    function restartAutoplay() {
      if (autoplayId) { window.clearInterval(autoplayId); }
      startAutoplay();
    }

    // suporte a swipe (touch) no mobile
    var startX = 0;
    var isDragging = false;

    track.addEventListener("touchstart", function (e) {
      startX = e.touches[0].clientX;
      isDragging = true;
      if (autoplayId) { window.clearInterval(autoplayId); }
    }, { passive: true });

    track.addEventListener("touchmove", function () {
      // apenas escuta; o cálculo final é feito no touchend
    }, { passive: true });

    track.addEventListener("touchend", function (e) {
      if (!isDragging) { return; }
      isDragging = false;
      var endX = e.changedTouches[0].clientX;
      var diff = startX - endX;
      var threshold = 40;
      if (diff > threshold) { next(); }
      else if (diff < -threshold) { prev(); }
      restartAutoplay();
    });

    update();
    startAutoplay();
  }

  /* -----------------------------------------------------------
     INICIALIZAÇÃO
     ----------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", function () {
    setupWhatsappLinks();
    setupYear();
    setupAccordion();
    setupCarousel();
  });
})();
