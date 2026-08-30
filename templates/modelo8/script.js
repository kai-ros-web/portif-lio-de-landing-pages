/* ============================================================
   DR NEUROVET — LANDING PAGE
   ------------------------------------------------------------
   CONFIG: troque aqui o número de WhatsApp e a mensagem padrão.
   Todos os botões com [data-whatsapp-cta] usam essas infos
   automaticamente — não é necessário editar nada no HTML.
   ============================================================ */
const CONFIG = {
  whatsappNumber: "5511999999999", // DDI + DDD + número, apenas dígitos
  defaultMessage: "Olá! Gostaria de agendar uma consulta.",
};

document.addEventListener("DOMContentLoaded", () => {
  initWhatsappLinks();
  initMobileNav();
  initStickyHeader();
  initScrollSpy();
  initRevealOnScroll();
  initTestimonialsDots();
  initCurrentYear();
});

/* ----------------------------------------------------------
   Links de WhatsApp
   Monta o link https://wa.me/ com a mensagem de cada botão
   (ou a mensagem padrão) e abre em nova aba.
---------------------------------------------------------- */
function initWhatsappLinks() {
  const links = document.querySelectorAll("[data-whatsapp-cta]");
  links.forEach((link) => {
    const message = link.getAttribute("data-wa-message") || CONFIG.defaultMessage;
    const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    link.setAttribute("href", url);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener noreferrer");
  });
}

/* ----------------------------------------------------------
   Menu mobile
---------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById("navToggle");
  const nav = document.getElementById("mainNav");
  if (!toggle || !nav) return;

  const closeNav = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menu");
    document.body.style.overflow = "";
  };

  const openNav = () => {
    nav.classList.add("is-open");
    toggle.setAttribute("aria-expanded", "true");
    toggle.setAttribute("aria-label", "Fechar menu");
    document.body.style.overflow = "hidden";
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.contains("is-open");
    isOpen ? closeNav() : openNav();
  });

  // Fecha o menu ao clicar em qualquer link dentro dele
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  // Fecha com a tecla Esc
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeNav();
  });

  // Se a tela crescer para desktop, garante que o menu não fica "preso" aberto
  window.addEventListener("resize", () => {
    if (window.innerWidth >= 900) closeNav();
  });
}

/* ----------------------------------------------------------
   Header fixo: ganha fundo sólido + sombra ao rolar
   Botão flutuante do WhatsApp: aparece após sair do topo
---------------------------------------------------------- */
function initStickyHeader() {
  const header = document.getElementById("header");
  const waFloat = document.getElementById("whatsappFloat");
  if (!header) return;

  const onScroll = () => {
    const scrolled = window.scrollY > 12;
    header.classList.toggle("is-scrolled", scrolled);
    if (waFloat) waFloat.classList.toggle("is-visible", window.scrollY > 400);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
}

/* ----------------------------------------------------------
   Scroll-spy: destaca o link do menu conforme a seção visível
---------------------------------------------------------- */
function initScrollSpy() {
  const sections = ["sobre", "servicos", "depoimentos", "tratamento"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) return;

  const setActive = (id) => {
    navLinks.forEach((link) => {
      const match = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("is-active", match);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* ----------------------------------------------------------
   Animação sutil de entrada ao rolar a página
---------------------------------------------------------- */
function initRevealOnScroll() {
  const items = document.querySelectorAll(".reveal");
  if (!items.length) return;

  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((el) => observer.observe(el));
}

/* ----------------------------------------------------------
   Depoimentos: indicadores (dots) para o carrossel mobile
---------------------------------------------------------- */
function initTestimonialsDots() {
  const track = document.getElementById("testimonialsTrack");
  const dotsWrap = document.getElementById("testimonialsDots");
  if (!track || !dotsWrap) return;

  const cards = Array.from(track.children);
  if (!cards.length) return;

  cards.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Ir para o depoimento ${i + 1}`);
    if (i === 0) dot.classList.add("is-active");
    dot.addEventListener("click", () => {
      cards[i].scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
    });
    dotsWrap.appendChild(dot);
  });

  const dots = Array.from(dotsWrap.children);

  const updateActiveDot = () => {
    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Infinity;
    cards.forEach((card, i) => {
      const cardCenter = card.offsetLeft + card.offsetWidth / 2;
      const distance = Math.abs(cardCenter - trackCenter);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = i;
      }
    });
    dots.forEach((dot, i) => dot.classList.toggle("is-active", i === closestIndex));
  };

  let ticking = false;
  track.addEventListener(
    "scroll",
    () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          updateActiveDot();
          ticking = false;
        });
        ticking = true;
      }
    },
    { passive: true }
  );
}

/* ----------------------------------------------------------
   Ano atual no rodapé
---------------------------------------------------------- */
function initCurrentYear() {
  const el = document.getElementById("currentYear");
  if (el) el.textContent = new Date().getFullYear();
}
