(() => {
  const STORAGE_KEY = 'noelwish_incomplete_surprise';
  const MAX_AGE = 7 * 24 * 60 * 60 * 1000;
  const copy = {
    fr:{secure:'Paiement sécurisé',catalogNote:'Choisissez votre attention puis personnalisez-la en quelques étapes.',personal:'Créé pour cette personne',languages:'Disponible en 5 langues',support:'Aide par e-mail',title:'Ce que vous offrez',letter:'Une lettre illustrée, signée par le Père Noël et envoyée au moment choisi.',surprise:'Une surprise choisie selon ses goûts, avec votre petit mot.',box:'Plusieurs attentions personnalisées réunies dans un grand coffret.',resume:'Votre surprise vous attend',resumeText:'Reprenez la personnalisation là où vous l’avez laissée.',resumeCta:'Reprendre',dismiss:'Fermer'},
    en:{secure:'Secure payment',catalogNote:'Choose your gift, then personalize it in a few simple steps.',personal:'Made for this person',languages:'Available in 5 languages',support:'Email support',title:'What you are giving',letter:'An illustrated letter signed by Santa and sent at the time you choose.',surprise:'A surprise selected around their interests, with your personal note.',box:'Several personalized treats brought together in one generous box.',resume:'Your surprise is waiting',resumeText:'Continue the personalization you started.',resumeCta:'Continue',dismiss:'Close'},
    es:{secure:'Pago seguro',catalogNote:'Elige tu detalle y personalízalo en unos sencillos pasos.',personal:'Creado para esa persona',languages:'Disponible en 5 idiomas',support:'Ayuda por email',title:'Lo que vas a regalar',letter:'Una carta ilustrada, firmada por Papá Noel y enviada cuando tú elijas.',surprise:'Una sorpresa elegida según sus gustos, con tu mensaje personal.',box:'Varios detalles personalizados reunidos en una gran caja.',resume:'Tu sorpresa te espera',resumeText:'Continúa la personalización que empezaste.',resumeCta:'Continuar',dismiss:'Cerrar'},
    pt:{secure:'Pagamento seguro',catalogNote:'Escolha seu presente e personalize em poucas etapas.',personal:'Feito para essa pessoa',languages:'Disponível em 5 idiomas',support:'Ajuda por email',title:'O que você vai oferecer',letter:'Uma carta ilustrada, assinada pelo Papai Noel e enviada no momento escolhido.',surprise:'Uma surpresa escolhida conforme os gostos, com sua mensagem.',box:'Vários presentes personalizados reunidos em uma grande caixa.',resume:'Sua surpresa está esperando',resumeText:'Continue a personalização que você começou.',resumeCta:'Continuar',dismiss:'Fechar'},
    de:{secure:'Sichere Zahlung',catalogNote:'Wähle deine Aufmerksamkeit und personalisiere sie in wenigen Schritten.',personal:'Für diese Person gemacht',languages:'In 5 Sprachen verfügbar',support:'Hilfe per E-Mail',title:'Was du verschenkst',letter:'Ein illustrierter, vom Weihnachtsmann signierter Brief zum gewählten Zeitpunkt.',surprise:'Eine Überraschung passend zu den Interessen, mit deiner Nachricht.',box:'Mehrere persönliche Aufmerksamkeiten in einer großen Geschenkbox.',resume:'Deine Überraschung wartet',resumeText:'Setze deine begonnene Personalisierung fort.',resumeCta:'Fortsetzen',dismiss:'Schließen'}
  };

  const language = () => copy[document.documentElement.lang] ? document.documentElement.lang : 'en';
  const words = () => copy[language()];
  const safeRead = () => {
    try {
      const value = JSON.parse(localStorage.getItem(STORAGE_KEY) || 'null');
      if (!value || !['letter','surprise','big'].includes(value.product) || Date.now() - value.startedAt > MAX_AGE) return null;
      return value;
    } catch { return null; }
  };
  const save = product => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify({product, startedAt:Date.now()})); } catch {}
  };
  const clear = () => { try { localStorage.removeItem(STORAGE_KEY); } catch {} };

  function addStyles() {
    const style = document.createElement('style');
    style.textContent = `.nw-trust{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:26px 0}.nw-trust div{display:flex;align-items:center;justify-content:center;gap:8px;min-height:58px;padding:12px;border:1px solid #f6d37b55;border-radius:16px;background:#fff8ea0d;color:#fff6e9;font-size:13px;font-weight:700;text-align:center}.nw-examples{margin-top:52px}.nw-example-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px}.nw-example{min-height:190px;display:flex;flex-direction:column}.nw-example .feature-icon{font-size:38px}.nw-example p{flex:1}.nw-recovery{position:fixed;left:50%;bottom:18px;z-index:80;width:min(620px,calc(100% - 28px));transform:translateX(-50%);display:flex;align-items:center;gap:16px;padding:16px 18px;border:1px solid #f6d37b;background:#fff9ec;color:#4f1119;border-radius:18px;box-shadow:0 18px 60px #1d000888}.nw-recovery-copy{flex:1}.nw-recovery strong{display:block;font-family:'Playfair Display',serif;font-size:19px}.nw-recovery p{margin:3px 0 0;font-size:13px;color:#725158}.nw-recovery .btn{padding:11px 17px}.nw-recovery-close{border:0;background:transparent;color:#6f4f54;font-size:21px;padding:6px}@media(max-width:760px){.nw-trust{grid-template-columns:1fr 1fr}.nw-example-grid{grid-template-columns:1fr}.nw-recovery{align-items:flex-start;flex-wrap:wrap}.nw-recovery-copy{min-width:190px}}@media(max-width:420px){.nw-trust{grid-template-columns:1fr}.nw-recovery .btn{width:100%}}`;
    document.head.appendChild(style);
  }

  function renderConversionBlocks() {
    const gifts = document.getElementById('gifts');
    const plans = gifts?.querySelector('.plans');
    if (!gifts || !plans || gifts.querySelector('.nw-trust')) return;
    const w = words();
    const catalogNote = gifts.querySelector('[data-i="coming"]');
    if (catalogNote) catalogNote.textContent = w.catalogNote;
    const trust = document.createElement('div');
    trust.className = 'nw-trust';
    trust.setAttribute('aria-label', w.secure);
    trust.innerHTML = `<div>🔒 ${w.secure}</div><div>✨ ${w.personal}</div><div>🌍 ${w.languages}</div><div>💌 ${w.support}</div>`;
    plans.before(trust);
    const examples = document.createElement('section');
    examples.className = 'nw-examples';
    examples.innerHTML = `<div class="center"><p class="eyebrow">NoelWish</p><h2>${w.title}</h2></div><div class="nw-example-grid"><article class="card nw-example"><div class="feature-icon">💌</div><h3>Magic Letter</h3><p>${w.letter}</p><button class="btn secondary" type="button" data-product="letter">${w.resumeCta} →</button></article><article class="card nw-example"><div class="feature-icon">🎀</div><h3>Santa Surprise</h3><p>${w.surprise}</p><button class="btn secondary" type="button" data-product="surprise">${w.resumeCta} →</button></article><article class="card nw-example"><div class="feature-icon">🎄</div><h3>Big Christmas Box</h3><p>${w.box}</p><button class="btn secondary" type="button" data-product="big">${w.resumeCta} →</button></article></div>`;
    plans.after(examples);
    examples.addEventListener('click', event => {
      const button = event.target.closest('[data-product]');
      if (!button) return;
      window.noelwishTrack?.('gift_example_selected', {product:button.dataset.product});
      window.startGiftFlow?.(button.dataset.product);
    });
    window.noelwishTrack?.('conversion_trust_rendered', {section:'gifts'});
  }

  function refreshNeutralWording() {
    const w = words();
    const catalogNote = document.querySelector('#gifts [data-i="coming"]');
    if (catalogNote) catalogNote.textContent = w.catalogNote;
    document.querySelectorAll('#gift-modal .notice').forEach(element => {
      if (/Stripe/i.test(element.textContent)) element.textContent = w.secure;
    });
  }

  function showRecovery() {
    const saved = safeRead();
    if (!saved || document.querySelector('.nw-recovery')) return;
    const w = words();
    const banner = document.createElement('aside');
    banner.className = 'nw-recovery';
    banner.setAttribute('aria-live', 'polite');
    banner.innerHTML = `<div class="nw-recovery-copy"><strong>${w.resume}</strong><p>${w.resumeText}</p></div><button class="btn" type="button">${w.resumeCta}</button><button class="nw-recovery-close" type="button" aria-label="${w.dismiss}">×</button>`;
    banner.querySelector('.btn').addEventListener('click', () => {
      window.noelwishTrack?.('personalization_resumed', {product:saved.product});
      location.hash = 'gifts';
      window.startGiftFlow?.(saved.product);
      banner.remove();
    });
    banner.querySelector('.nw-recovery-close').addEventListener('click', () => {
      window.noelwishTrack?.('personalization_recovery_dismissed', {product:saved.product});
      clear();
      banner.remove();
    });
    document.body.appendChild(banner);
    window.noelwishTrack?.('personalization_recovery_shown', {product:saved.product});
  }

  function installRecoveryTracking() {
    const original = window.startGiftFlow;
    if (typeof original !== 'function' || original.__recoveryWrapped) return;
    const wrapped = function(product, ...args) {
      if (['letter','surprise','big'].includes(product)) save(product);
      window.noelwishTrack?.('personalization_saved_locally', {product});
      return original.call(this, product, ...args);
    };
    wrapped.__recoveryWrapped = true;
    window.startGiftFlow = wrapped;
  }



  const spanishGiftLabels = {"LETTRE MAGIQUE":"CARTA MÁGICA","Lettre magique":"Carta mágica","Fermer":"Cerrar","Enter the details of the person receiving the surprise, then yours.":"Introduce los datos de quien recibirá la sorpresa y después los tuyos.","Recipient email — the letter will be sent here":"Email del destinatario — la carta se enviará aquí","Your first name — from":"Tu nombre — de parte de","Your email — order confirmation":"Tu email — confirmación del pedido","e.g. Daiane":"Ej. Daiane","e.g. Olivier":"Ej. Olivier","recipient@example.com":"destinatario@ejemplo.com","you@example.com":"tu@ejemplo.com","Add the recipient’s name and email, plus your name and email.":"Introduce el nombre y el email del destinatario, además de tu nombre y tu email.","Add the recipient and sender details, plus the age group.":"Introduce los datos del destinatario y del remitente, además del grupo de edad.","Recipient age group":"Grupo de edad del destinatario","0–3 ans":"0–3 años","4–7 ans":"4–7 años","8–12 ans":"8–12 años","Adolescent":"Adolescente","Adulte":"Adulto","Magique et émouvant":"Mágico y emotivo","Drôle et joyeux":"Divertido y alegre","Doux et familial":"Tierno y familiar","Pour un enfant":"Para un niño","Voyage":"Viajes","Beauté":"Belleza","Gourmand":"Gastronomía","Livres":"Libros","Your personal message…":"Tu mensaje personal…","Choose a style and add your message.":"Elige un tono y añade tu mensaje.","Choose the delivery date and time.":"Elige la fecha y la hora de envío.","Choose a future date and time.":"Elige una fecha y una hora futuras.","Schedule up to 30 days ahead in your current time zone.":"Programa el envío hasta con 30 días de antelación, en tu zona horaria actual.","Their preferences: hobbies, colors, characters, activities, useful sizes…":"Sus gustos: aficiones, colores, personajes, actividades, tallas útiles…","Avoid (optional): allergies, items already owned, dislikes…":"A evitar (opcional): alergias, objetos que ya tiene, gustos…","The note to include in the box…":"El mensaje para incluir en la caja…","The shipping address will be collected securely during payment. The elves prepare the parcel within 7 business days before dispatch.":"La dirección de envío se solicitará de forma segura al pagar. Los elfos preparan el paquete en un plazo de 7 días laborables antes de enviarlo.","Choose a theme, add their preferences and a message.":"Elige un tema, indica sus gustos y añade un mensaje.","Digital delivery by email.":"Envío digital por email.","Physical box — shipping address collected at payment. The elves prepare it within 7 business days before dispatch.":"Caja física — la dirección se solicita al pagar. Los elfos la preparan en un plazo de 7 días laborables antes de enviarla."};
  function translateSpanishGift(modal) {
    if (document.documentElement.lang !== 'es') return;
    const translate = value => {
      const trimmed = value.trim();
      if (spanishGiftLabels[trimmed]) return value.replace(trimmed, spanishGiftLabels[trimmed]);
      for (const key of ['LETTRE MAGIQUE','Lettre magique','Magique et émouvant','Drôle et joyeux','Doux et familial','Pour un enfant','Voyage','Beauté','Gourmand','Livres']) {
        if (trimmed.endsWith(key)) return value.slice(0, value.lastIndexOf(key)) + spanishGiftLabels[key];
      }
      return value;
    };
    const walker = document.createTreeWalker(modal, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (node.parentElement.closest('input,textarea,#gift-summary')) continue;
      if (node.parentElement.tagName === 'OPTION' && !node.parentElement.hasAttribute('value')) node.parentElement.value = node.parentElement.textContent;
      const translated = translate(node.nodeValue);
      if (translated !== node.nodeValue) node.nodeValue = translated;
    }
    modal.querySelectorAll('[placeholder],[aria-label]').forEach(el => {
      for (const attr of ['placeholder','aria-label']) {
        const value = el.getAttribute(attr);
        if (value && spanishGiftLabels[value]) el.setAttribute(attr, spanishGiftLabels[value]);
      }
    });
  }

  function improveGiftForm() {
    const modal = document.getElementById('gift-modal');
    if (!modal) return;
    const enhance = () => {
      translateSpanishGift(modal);
      modal.querySelectorAll('#gift-name,#gift-email,#gift-sender,#gift-sender-email,#gift-age').forEach(field => {
        if (!field.required) field.required = true;
        field.setAttribute('aria-required', 'true');
        field.setAttribute('aria-describedby', 'gift-error');
      });
      modal.querySelectorAll('input[type=email]').forEach(field => {
        field.autocomplete = 'email';
        field.inputMode = 'email';
      });
      const error = modal.querySelector('#gift-error');
      if (!error) return;
      error.setAttribute('role', 'alert');
      error.setAttribute('aria-live', 'assertive');
      const message = error.textContent.trim();
      if (!message || error.dataset.announced === message) return;
      error.dataset.announced = message;
      const fields = [...modal.querySelectorAll('input[required],select[required]')];
      fields.forEach(field => field.setAttribute('aria-invalid', String(!field.checkValidity())));
      const invalid = fields.find(field => !field.checkValidity());
      if (invalid) {
        invalid.focus({preventScroll:true});
        invalid.scrollIntoView({block:'center',behavior:'smooth'});
      } else error.scrollIntoView({block:'nearest',behavior:'smooth'});
    };
    new MutationObserver(enhance).observe(document.getElementById('gift-flow'), {childList:true,subtree:true,characterData:true});
    modal.addEventListener('input', event => {
      if (event.target.matches('input,select')) {
        event.target.removeAttribute('aria-invalid');
        const error = modal.querySelector('#gift-error');
        if (error) delete error.dataset.announced;
      }
    });
    const style = document.createElement('style');
    style.textContent = `
      #gift-modal .input-error:not(:empty){color:#861326;background:#fff0ef;border:1px solid #a92438;border-left:4px solid #a92438;border-radius:8px;padding:12px;margin-top:14px;font-weight:700;line-height:1.5}
      #gift-modal [aria-invalid="true"]{border:2px solid #a92438}
      #gift-modal .field:focus{outline:3px solid #7b182a;outline-offset:2px}
      #gift-modal .gift-field-label{display:block;margin:16px 0 7px;font-weight:700}
      @media(max-width:600px){
        #gift-modal{padding:10px;align-items:center}
        #gift-modal .gift-panel{width:100%;max-height:calc(100dvh - 20px);padding:36px 18px 18px;overscroll-behavior:contain;scroll-padding-block:24px}
        #gift-modal .field{font-size:16px;min-height:48px;width:100%;min-width:0}
        #gift-modal .gift-actions{position:sticky;bottom:-18px;background:#fff5df;padding:12px 0;margin-top:16px;z-index:2;flex-wrap:wrap}
        #gift-modal .gift-actions button{min-height:48px;flex:1;white-space:normal}
        #gift-modal .modal-close{min-width:44px;min-height:44px}
      }`;
    document.head.appendChild(style);
    enhance();
  }

  function init() {
    improveGiftForm();
    const directProduct = new URLSearchParams(location.search).get('personalize');
    if (directProduct === 'letter') {
      const cleanUrl = new URL(location.href);
      cleanUrl.searchParams.delete('personalize');
      cleanUrl.hash = 'gifts';
      history.replaceState(null, '', cleanUrl);
      window.startGiftFlow?.('letter');
    }
    addStyles();
    installRecoveryTracking();
    renderConversionBlocks();
    refreshNeutralWording();
    const params = new URLSearchParams(location.search);
    if (params.get('checkout') === 'cancelled') {
      const productMap = {'magic-letter':'letter','santa-surprise':'surprise','big-christmas-box':'big'};
      const product = productMap[params.get('product')];
      if (product) save(product);
      window.noelwishTrack?.('checkout_cancelled', {product:params.get('product')});
    }
    setTimeout(showRecovery, 500);
    document.getElementById('language')?.addEventListener('change', () => setTimeout(() => {
      document.querySelector('.nw-trust')?.remove();
      document.querySelector('.nw-examples')?.remove();
      document.querySelector('.nw-recovery')?.remove();
      renderConversionBlocks();
      refreshNeutralWording();
      showRecovery();
    }, 0));
    document.addEventListener('click', () => setTimeout(refreshNeutralWording, 0));
    addEventListener('pagehide', () => {
      const unfinished = safeRead();
      if (unfinished) window.noelwishTrack?.('personalization_abandoned', {product:unfinished.product});
    });
  }

  window.noelwishClearRecovery = clear;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, {once:true});
  else init();
})();
