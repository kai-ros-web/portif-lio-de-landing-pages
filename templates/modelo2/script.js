/* ============================================================
   CONFIGURAÇÃO RÁPIDA
   Troque o número de WhatsApp e a mensagem padrão aqui.
   Formato do número: código do país + DDD + número, só dígitos.
   Ex: 55 (Brasil) + 11 (DDD) + 999999999
============================================================ */
const CONFIG = {
  whatsappNumber: "5511999999999",
  defaultMessage: "Olá! Gostaria de falar sobre o meu caso."
};

/* ============================================================
   LINKS DE WHATSAPP
   Preenche automaticamente todo elemento com a classe
   "js-whatsapp" usando o número acima e a mensagem definida
   no atributo data-wa-message (ou a mensagem padrão).
============================================================ */
function buildWhatsAppLink(message){
  const text = encodeURIComponent(message || CONFIG.defaultMessage);
  return `https://wa.me/${CONFIG.whatsappNumber}?text=${text}`;
}

function wireWhatsAppLinks(){
  document.querySelectorAll(".js-whatsapp, #whatsapp-float").forEach((el) => {
    const message = el.getAttribute("data-wa-message");
    el.setAttribute("href", buildWhatsAppLink(message));
    el.setAttribute("target", "_blank");
    el.setAttribute("rel", "noopener noreferrer");
  });
}

/* ============================================================
   MENU MOBILE
============================================================ */
function wireMobileNav(){
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("main-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.classList.toggle("is-open", isOpen);
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ============================================================
   DESTAQUE DO LINK ATIVO NO MENU (SCROLLSPY)
============================================================ */
function wireScrollSpy(){
  const links = Array.from(document.querySelectorAll(".main-nav a"));
  if (!links.length) return;

  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const id = `#${entry.target.id}`;
      links.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === id);
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  sections.forEach((section) => observer.observe(section));
}

/* ============================================================
   ANIMAÇÃO DE ENTRADA AO ROLAR A PÁGINA
============================================================ */
function wireRevealOnScroll(){
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced){
    items.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting){
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  items.forEach((item) => observer.observe(item));
}

/* ============================================================
   SELO CARIMBANDO NO HERO (efeito de entrada)
============================================================ */
function wireHeroStamp(){
  const seal = document.querySelector(".seal--hero");
  if (!seal) return;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced){
    seal.style.opacity = "1";
    seal.style.transform = "none";
    return;
  }
  requestAnimationFrame(() => seal.classList.add("is-stamped"));
}

/* ============================================================
   ACORDEÃO DE PERGUNTAS FREQUENTES
============================================================ */
function wireFaq(){
  const items = document.querySelectorAll(".faq-item");
  items.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    question.addEventListener("click", () => {
      const isOpen = item.classList.contains("is-open");

      items.forEach((other) => {
        other.classList.remove("is-open");
        other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
        other.querySelector(".faq-answer").style.maxHeight = null;
      });

      if (!isOpen){
        item.classList.add("is-open");
        question.setAttribute("aria-expanded", "true");
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });
}

/* ============================================================
   CARROSSEL DE DEPOIMENTOS
============================================================ */
function wireCarousel(){
  const track = document.getElementById("carousel-track");
  const dotsWrap = document.getElementById("carousel-dots");
  const prevBtn = document.getElementById("carousel-prev");
  const nextBtn = document.getElementById("carousel-next");
  if (!track || !dotsWrap) return;

  const slides = Array.from(track.children);
  let index = 0;
  let autoplayTimer = null;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.setAttribute("aria-label", `Ir para depoimento ${i + 1}`);
    if (i === 0) dot.classList.add("is-active");
    dot.addEventListener("click", () => goTo(i));
    dotsWrap.appendChild(dot);
  });
  const dots = Array.from(dotsWrap.children);

  function goTo(i){
    index = (i + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    dots.forEach((dot, di) => dot.classList.toggle("is-active", di === index));
  }

  function startAutoplay(){
    if (prefersReduced) return;
    stopAutoplay();
    autoplayTimer = setInterval(() => goTo(index + 1), 6000);
  }
  function stopAutoplay(){
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  prevBtn.addEventListener("click", () => { goTo(index - 1); startAutoplay(); });
  nextBtn.addEventListener("click", () => { goTo(index + 1); startAutoplay(); });

  const carousel = document.getElementById("carousel");
  carousel.addEventListener("mouseenter", stopAutoplay);
  carousel.addEventListener("mouseleave", startAutoplay);
  carousel.addEventListener("focusin", stopAutoplay);
  carousel.addEventListener("focusout", startAutoplay);

  goTo(0);
  startAutoplay();
}

/* ============================================================
   ANO NO RODAPÉ
============================================================ */
function wireFooterYear(){
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ============================================================
   INICIALIZAÇÃO
============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  wireWhatsAppLinks();
  wireMobileNav();
  wireScrollSpy();
  wireRevealOnScroll();
  wireHeroStamp();
  wireFaq();
  wireCarousel();
  wireFooterYear();
});
