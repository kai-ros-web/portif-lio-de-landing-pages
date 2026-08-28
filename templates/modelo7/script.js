(function () {
  "use strict";

  /* =====================================================================
     ANO NO RODAPÉ
     ===================================================================== */
  var anoEl = document.getElementById("ano");
  if (anoEl) {
    anoEl.textContent = new Date().getFullYear();
  }

  /* =====================================================================
     MENU MOBILE
     ===================================================================== */
  var hamburger = document.getElementById("hamburger");
  var mobileMenu = document.getElementById("mobileMenu");

  function closeMobileMenu() {
    if (!mobileMenu || !hamburger) return;
    mobileMenu.classList.remove("is-open");
    hamburger.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  function toggleMobileMenu() {
    if (!mobileMenu || !hamburger) return;
    var isOpen = mobileMenu.classList.toggle("is-open");
    hamburger.setAttribute("aria-expanded", isOpen ? "true" : "false");
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  if (hamburger && mobileMenu) {
    hamburger.addEventListener("click", toggleMobileMenu);

    var mobileLinks = mobileMenu.querySelectorAll("a");
    for (var i = 0; i < mobileLinks.length; i++) {
      mobileLinks[i].addEventListener("click", closeMobileMenu);
    }

    // Fecha o menu ao aumentar a tela para tamanho de desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024) {
        closeMobileMenu();
      }
    });
  }

  /* =====================================================================
     CARROSSEL DE SERVIÇOS (arrasta com os botões, scroll nativo)
     ===================================================================== */
  var servicesCarousel = document.getElementById("servicesCarousel");
  var servicesPrev = document.getElementById("servicesPrev");
  var servicesNext = document.getElementById("servicesNext");

  function scrollCarouselBy(carousel, direction) {
    if (!carousel) return;
    var card = carousel.querySelector(".service-card");
    var amount = card ? card.getBoundingClientRect().width + 16 : 300;
    carousel.scrollBy({ left: amount * direction, behavior: "smooth" });
  }

  if (servicesCarousel && servicesPrev && servicesNext) {
    servicesPrev.addEventListener("click", function () {
      scrollCarouselBy(servicesCarousel, -1);
    });
    servicesNext.addEventListener("click", function () {
      scrollCarouselBy(servicesCarousel, 1);
    });
  }

  /* =====================================================================
     CARROSSEL DE DEPOIMENTOS (com bolinhas de navegação)
     ===================================================================== */
  var track = document.getElementById("testimonialsTrack");
  var dotsWrap = document.getElementById("testimonialsDots");

  if (track && dotsWrap) {
    var slides = track.querySelectorAll(".testimonial");
    var dots = [];

    slides.forEach(function (slide, index) {
      var dot = document.createElement("button");
      dot.type = "button";
      dot.setAttribute("aria-label", "Ir para depoimento " + (index + 1));
      if (index === 0) dot.classList.add("is-active");
      dot.addEventListener("click", function () {
        slide.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      });
      dotsWrap.appendChild(dot);
      dots.push(dot);
    });

    function updateActiveDot() {
      var trackCenter = track.scrollLeft + track.clientWidth / 2;
      var closestIndex = 0;
      var closestDistance = Infinity;

      slides.forEach(function (slide, index) {
        var slideCenter = slide.offsetLeft + slide.clientWidth / 2;
        var distance = Math.abs(trackCenter - slideCenter);
        if (distance < closestDistance) {
          closestDistance = distance;
          closestIndex = index;
        }
      });

      dots.forEach(function (dot, index) {
        dot.classList.toggle("is-active", index === closestIndex);
      });
    }

    var scrollTimeout;
    track.addEventListener("scroll", function () {
      window.clearTimeout(scrollTimeout);
      scrollTimeout = window.setTimeout(updateActiveDot, 100);
    });
  }

  /* =====================================================================
     ACORDEÃO (FAQ)
     ===================================================================== */
  var accordion = document.getElementById("accordion");
  if (accordion) {
    var triggers = accordion.querySelectorAll(".accordion__trigger");

    triggers.forEach(function (trigger) {
      var panel = trigger.nextElementSibling;

      trigger.addEventListener("click", function () {
        var isOpen = trigger.getAttribute("aria-expanded") === "true";

        // Fecha todos os outros itens (acordeão de item único aberto)
        triggers.forEach(function (otherTrigger) {
          if (otherTrigger !== trigger) {
            otherTrigger.setAttribute("aria-expanded", "false");
            var otherPanel = otherTrigger.nextElementSibling;
            if (otherPanel) otherPanel.style.maxHeight = null;
          }
        });

        if (isOpen) {
          trigger.setAttribute("aria-expanded", "false");
          panel.style.maxHeight = null;
        } else {
          trigger.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = panel.scrollHeight + "px";
        }
      });
    });
  }

  /* =====================================================================
     FORMULÁRIO DE CONTATO -> ENVIA PARA O WHATSAPP
     ===================================================================== */
  var form = document.getElementById("contactForm");
  var WHATSAPP_NUMBER = "5511999999999"; // <-- troque pelo número real (DDI+DDD+numero, só dígitos)

  if (form) {
    var nomeInput = document.getElementById("nome");
    var telefoneInput = document.getElementById("telefone");
    var areaInput = document.getElementById("area");
    var mensagemInput = document.getElementById("mensagem");
    var formNote = document.getElementById("formNote");

    function setError(inputEl, errorEl, message) {
      if (!inputEl || !errorEl) return;
      errorEl.textContent = message || "";
      var row = inputEl.closest(".form__row");
      if (row) row.classList.toggle("has-error", Boolean(message));
    }

    function isValidPhone(value) {
      var digits = value.replace(/\D/g, "");
      return digits.length >= 10;
    }

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      formNote.textContent = "";
      formNote.classList.remove("is-success");

      var nomeValido = nomeInput.value.trim().length >= 3;
      var telefoneValido = isValidPhone(telefoneInput.value);
      var mensagemValida = mensagemInput.value.trim().length >= 5;

      setError(nomeInput, document.getElementById("erroNome"), nomeValido ? "" : "Informe seu nome completo.");
      setError(telefoneInput, document.getElementById("erroTelefone"), telefoneValido ? "" : "Informe um telefone válido com DDD.");
      setError(mensagemInput, document.getElementById("erroMensagem"), mensagemValida ? "" : "Conte um pouco sobre o seu caso.");

      if (!nomeValido || !telefoneValido || !mensagemValida) {
        formNote.textContent = "Verifique os campos destacados acima.";
        return;
      }

      var partes = [
        "Olá, meu nome é " + nomeInput.value.trim() + ".",
        "Telefone: " + telefoneInput.value.trim() + ".",
        areaInput.value ? "Área de interesse: " + areaInput.value + "." : "",
        "Mensagem: " + mensagemInput.value.trim()
      ].filter(Boolean);

      var mensagemWhatsApp = encodeURIComponent(partes.join(" "));
      var whatsappUrl = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + mensagemWhatsApp;

      formNote.textContent = "Tudo certo! Abrindo o WhatsApp...";
      formNote.classList.add("is-success");

      window.open(whatsappUrl, "_blank", "noopener");
      form.reset();
    });
  }

  /* =====================================================================
     FECHA O MENU MOBILE AO PRESSIONAR "ESC"
     ===================================================================== */
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMobileMenu();
    }
  });
})();
