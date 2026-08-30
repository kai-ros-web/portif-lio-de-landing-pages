/* =====================================================================
   ADVOGADO 2.0 — SCRIPT
   =====================================================================
   Sumário:
   1. Ano atual no rodapé
   2. Validação e envio do formulário
   3. Aviso (toast) de sucesso / erro
   4. Carrossel de aulas (arraste/deslize + bolinhas)
   5. Rolagem suave dos botões "Quero me inscrever agora"
   6. Modal de vídeo dos depoimentos
   ===================================================================== */

(function () {
  'use strict';

  /* -------------------------------------------------------------------
     1. Ano atual no rodapé
  ------------------------------------------------------------------- */
  var anoEl = document.getElementById('ano-atual');
  if (anoEl) {
    anoEl.textContent = String(new Date().getFullYear());
  }

  /* -------------------------------------------------------------------
     2 e 3. Formulário + aviso (toast)
  ------------------------------------------------------------------- */
  var form = document.getElementById('lead-form');
  var toast = document.getElementById('toast');
  var toastTimer = null;

  function showToast(message, isError) {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.toggle('is-error', !!isError);
    toast.classList.add('is-visible');

    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toast.classList.remove('is-visible');
    }, 4500);
  }

  function setFieldError(input, errorEl, message) {
    if (message) {
      input.setAttribute('aria-invalid', 'true');
      errorEl.textContent = message;
    } else {
      input.removeAttribute('aria-invalid');
      errorEl.textContent = '';
    }
  }

  function isValidEmail(value) {
    // Verificação simples e suficiente para formulários de captura de lead.
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());
  }

  function validateForm() {
    var nomeInput = document.getElementById('nome');
    var emailInput = document.getElementById('email');
    var nomeErro = document.getElementById('nome-erro');
    var emailErro = document.getElementById('email-erro');
    var valido = true;
    var primeiroInvalido = null;

    var nomeValor = nomeInput.value.trim();
    if (nomeValor.length < 3 || nomeValor.indexOf(' ') === -1) {
      setFieldError(nomeInput, nomeErro, 'Digite seu nome completo.');
      valido = false;
      primeiroInvalido = primeiroInvalido || nomeInput;
    } else {
      setFieldError(nomeInput, nomeErro, '');
    }

    var emailValor = emailInput.value.trim();
    if (!isValidEmail(emailValor)) {
      setFieldError(emailInput, emailErro, 'Digite um e-mail válido.');
      valido = false;
      primeiroInvalido = primeiroInvalido || emailInput;
    } else {
      setFieldError(emailInput, emailErro, '');
    }

    if (primeiroInvalido) primeiroInvalido.focus();
    return valido;
  }

  if (form) {
    // Remove a mensagem de erro assim que a pessoa começa a corrigir o campo.
    form.addEventListener('input', function (event) {
      var target = event.target;
      if (target.id === 'nome') {
        setFieldError(target, document.getElementById('nome-erro'), '');
      }
      if (target.id === 'email') {
        setFieldError(target, document.getElementById('email-erro'), '');
      }
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      if (!validateForm()) {
        showToast('Verifique os campos destacados e tente novamente.', true);
        return;
      }

      var submitBtn = document.getElementById('submit-btn');
      var label = submitBtn.querySelector('.btn__label');
      var textoOriginal = label.textContent;

      submitBtn.disabled = true;
      label.textContent = 'Enviando...';

      /* ---------------------------------------------------------------
         INTEGRAÇÃO COM SEU SISTEMA DE E-MAIL / CRM
         Troque o bloco abaixo por uma chamada real, por exemplo:

         fetch('https://SEU-ENDPOINT-AQUI', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify({
             nome: document.getElementById('nome').value,
             email: document.getElementById('email').value
           })
         })
         .then(function () { ...sucesso... })
         .catch(function () { ...erro... });

         Por enquanto, simulamos o envio para que a página funcione
         de forma independente, sem precisar de um servidor.
      --------------------------------------------------------------- */
      setTimeout(function () {
        submitBtn.disabled = false;
        label.textContent = textoOriginal;
        form.reset();
        showToast('Inscrição realizada! Confira seu e-mail em instantes.', false);
      }, 900);
    });
  }

  /* -------------------------------------------------------------------
     4. Carrossel de aulas
  ------------------------------------------------------------------- */
  var track = document.getElementById('carousel-track');
  var dotsWrap = document.getElementById('carousel-dots');

  if (track && dotsWrap) {
    var cards = Array.prototype.slice.call(track.children);

    cards.forEach(function (card, index) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'dot' + (index === 0 ? ' is-active' : '');
      dot.setAttribute('role', 'tab');
      dot.setAttribute('aria-label', 'Ir para a aula ' + (index + 1));
      dot.addEventListener('click', function () {
        card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      });
      dotsWrap.appendChild(dot);
    });

    var dots = Array.prototype.slice.call(dotsWrap.children);

    function setActiveDotByIndex(activeIndex) {
      dots.forEach(function (dot, i) {
        dot.classList.toggle('is-active', i === activeIndex);
      });
    }

    // Descobre qual card está mais visível/centralizado durante a rolagem.
    var observer = null;
    if ('IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
              var idx = cards.indexOf(entry.target);
              if (idx > -1) setActiveDotByIndex(idx);
            }
          });
        },
        { root: track, threshold: [0.6] }
      );
      cards.forEach(function (card) { observer.observe(card); });
    }
  }

  /* -------------------------------------------------------------------
     5. Rolagem suave para o formulário no topo
  ------------------------------------------------------------------- */
  var scrollButtons = document.querySelectorAll('.cta-scroll');
  scrollButtons.forEach(function (btn) {
    btn.addEventListener('click', function (event) {
      var destino = document.getElementById('topo');
      if (!destino) return;
      event.preventDefault();
      destino.scrollIntoView({ behavior: 'smooth', block: 'start' });

      var nomeInput = document.getElementById('nome');
      if (nomeInput) {
        setTimeout(function () { nomeInput.focus({ preventScroll: true }); }, 500);
      }
    });
  });

  /* -------------------------------------------------------------------
     6. Modal de vídeo dos depoimentos
  ------------------------------------------------------------------- */
  var modal = document.getElementById('video-modal');
  var modalContent = document.getElementById('modal-video-content');
  var lastFocusedEl = null;

  /* ---------------------------------------------------------------
     Troque os textos abaixo por um player real (YouTube/Vimeo), ex:
     mariana: '<iframe src="https://www.youtube.com/embed/SEU_ID" ...></iframe>'
  --------------------------------------------------------------- */
  var VIDEOS = {
    mariana: 'Vídeo do depoimento de Mariana Costa. Substitua este bloco por um player do YouTube/Vimeo.',
    rafael: 'Vídeo do depoimento de Rafael Almeida. Substitua este bloco por um player do YouTube/Vimeo.'
  };

  function openModal(key) {
    if (!modal || !modalContent) return;
    modalContent.textContent = VIDEOS[key] || 'Vídeo indisponível no momento.';
    lastFocusedEl = document.activeElement;
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var closeBtn = modal.querySelector('.modal__close');
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!modal) return;
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (modalContent) modalContent.textContent = '';
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  }

  document.querySelectorAll('.testimonial-card').forEach(function (card) {
    card.addEventListener('click', function () {
      openModal(card.getAttribute('data-video'));
    });
  });

  document.querySelectorAll('[data-close-modal]').forEach(function (el) {
    el.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && modal && modal.getAttribute('aria-hidden') === 'false') {
      closeModal();
    }
  });

}());
