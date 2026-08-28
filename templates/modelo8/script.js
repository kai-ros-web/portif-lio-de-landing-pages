/* =========================================================
   CONFIGURAÇÃO CENTRAL — mude telefone, WhatsApp, e-mail
   e endereço aqui. O site atualiza todos os links sozinho.
========================================================= */
var CONFIG = {
  phoneNumberRaw: "+551140001234",     // usado nos links "tel:"
  phoneDisplay:   "(11) 4000-1234",    // como aparece escrito na página
  whatsNumberRaw: "5511999999999",     // usado nos links do WhatsApp (DDI+DDD+numero, só dígitos)
  whatsDisplay:   "(11) 99999-9999",
  whatsMessage:   "Olá! Vim pelo site e gostaria de falar sobre o meu caso.",
  emailDisplay:   "contato@vasconcelosecruz.adv.br",
  addressDisplay: "Av. Paulista, 1000 · São Paulo, SP"
};

(function(){
  "use strict";

  function ready(fn){
    if(document.readyState !== "loading"){ fn(); }
    else{ document.addEventListener("DOMContentLoaded", fn); }
  }

  ready(function(){

    /* ---------- Aplica CONFIG em todos os elementos marcados ---------- */
    try{
      var whatsHref = "https://wa.me/" + CONFIG.whatsNumberRaw + "?text=" + encodeURIComponent(CONFIG.whatsMessage);
      var telHref = "tel:" + CONFIG.phoneNumberRaw;

      document.querySelectorAll('a[href^="https://wa.me/"]').forEach(function(a){ a.setAttribute("href", whatsHref); });
      document.querySelectorAll('a[href^="tel:"]').forEach(function(a){ a.setAttribute("href", telHref); });

      var map = {
        phoneDisplay: CONFIG.phoneDisplay,
        whatsDisplay: CONFIG.whatsDisplay,
        emailDisplay: CONFIG.emailDisplay,
        addressDisplay: CONFIG.addressDisplay
      };
      document.querySelectorAll("[data-config]").forEach(function(el){
        var key = el.getAttribute("data-config");
        if(map[key]){ el.textContent = map[key]; }
      });
    }catch(e){ console.error("Erro ao aplicar CONFIG:", e); }

    /* ---------- Ano no rodapé ---------- */
    var anoEl = document.getElementById("ano");
    if(anoEl){ anoEl.textContent = new Date().getFullYear(); }

    /* ---------- Menu mobile ---------- */
    var navToggle = document.getElementById("navToggle");
    var mobileMenu = document.getElementById("mobileMenu");
    if(navToggle && mobileMenu){
      function closeMenu(){
        mobileMenu.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      }
      function openMenu(){
        mobileMenu.classList.add("is-open");
        navToggle.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
      }
      navToggle.addEventListener("click", function(){
        var isOpen = mobileMenu.classList.contains("is-open");
        if(isOpen){ closeMenu(); } else { openMenu(); }
      });
      mobileMenu.querySelectorAll("[data-menu-link]").forEach(function(link){
        link.addEventListener("click", closeMenu);
      });
      document.addEventListener("keydown", function(e){
        if(e.key === "Escape"){ closeMenu(); }
      });
    }

    /* ---------- FAQ accordion ---------- */
    var faqItems = document.querySelectorAll(".faq-item");
    faqItems.forEach(function(item){
      var btn = item.querySelector(".faq-q");
      var panel = item.querySelector(".faq-a");
      var inner = item.querySelector(".faq-a-inner");
      if(!btn || !panel || !inner) return;

      btn.addEventListener("click", function(){
        var isOpen = item.getAttribute("data-open") === "true";

        // Fecha os outros itens (accordion exclusivo)
        faqItems.forEach(function(other){
          if(other !== item){
            other.setAttribute("data-open", "false");
            other.querySelector(".faq-q").setAttribute("aria-expanded", "false");
            other.querySelector(".faq-a").style.maxHeight = null;
          }
        });

        if(isOpen){
          item.setAttribute("data-open", "false");
          btn.setAttribute("aria-expanded", "false");
          panel.style.maxHeight = null;
        }else{
          item.setAttribute("data-open", "true");
          btn.setAttribute("aria-expanded", "true");
          panel.style.maxHeight = inner.offsetHeight + 24 + "px";
        }
      });
    });

    /* ---------- Reveal on scroll ---------- */
    var revealEls = document.querySelectorAll(".reveal");
    if("IntersectionObserver" in window && revealEls.length){
      var io = new IntersectionObserver(function(entries){
        entries.forEach(function(entry){
          if(entry.isIntersecting){
            entry.target.classList.add("in");
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
      revealEls.forEach(function(el){ io.observe(el); });
    }else{
      revealEls.forEach(function(el){ el.classList.add("in"); });
    }

    /* ---------- Validação do formulário de contato ---------- */
    var form = document.getElementById("contactForm");
    var status = document.getElementById("formStatus");
    if(form){
      function setError(field, hasError){
        var row = form.querySelector('[data-field="' + field + '"]');
        if(row){ row.classList.toggle("has-error", hasError); }
      }

      function validate(){
        var valid = true;
        var name = form.querySelector("#fName").value.trim();
        var phone = form.querySelector("#fPhone").value.trim();
        var area = form.querySelector("#fArea").value;
        var message = form.querySelector("#fMessage").value.trim();

        var nameOk = name.length >= 3;
        setError("name", !nameOk);
        if(!nameOk) valid = false;

        var phoneDigits = phone.replace(/\D/g, "");
        var phoneOk = phoneDigits.length >= 10 && phoneDigits.length <= 11;
        setError("phone", !phoneOk);
        if(!phoneOk) valid = false;

        var areaOk = area !== "";
        setError("area", !areaOk);
        if(!areaOk) valid = false;

        var messageOk = message.length >= 8;
        setError("message", !messageOk);
        if(!messageOk) valid = false;

        return valid;
      }

      /* Máscara simples de telefone brasileiro */
      var phoneInput = form.querySelector("#fPhone");
      if(phoneInput){
        phoneInput.addEventListener("input", function(){
          var digits = phoneInput.value.replace(/\D/g, "").slice(0, 11);
          var out = digits;
          if(digits.length > 10){
            out = digits.replace(/(\d{2})(\d{5})(\d{0,4})/, "($1) $2-$3");
          }else if(digits.length > 5){
            out = digits.replace(/(\d{2})(\d{4})(\d{0,4})/, "($1) $2-$3");
          }else if(digits.length > 2){
            out = digits.replace(/(\d{2})(\d{0,5})/, "($1) $2");
          }else if(digits.length > 0){
            out = digits.replace(/(\d{0,2})/, "($1");
          }
          phoneInput.value = out.trim();
        });
      }

      form.addEventListener("submit", function(e){
        e.preventDefault();
        status.classList.remove("show", "ok", "fail");

        if(!validate()){
          status.textContent = "Verifique os campos destacados antes de enviar.";
          status.classList.add("show", "fail");
          return;
        }

        var submitBtn = form.querySelector('button[type="submit"]');
        var originalLabel = submitBtn.textContent;
        submitBtn.disabled = true;
        submitBtn.textContent = "Enviando...";

        // Simulação de envio. Para integrar de verdade, troque este bloco
        // por uma chamada fetch() ao seu backend, planilha ou serviço de e-mail.
        setTimeout(function(){
          submitBtn.disabled = false;
          submitBtn.textContent = originalLabel;
          status.textContent = "Recebemos sua mensagem! Em breve entraremos em contato pelo telefone informado.";
          status.classList.add("show", "ok");
          form.reset();
        }, 900);
      });
    }

  });
})();