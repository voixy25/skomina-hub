(function () {
  'use strict';

  var STORAGE_KEY = 'skomina_lang';
  var COPIED_MS = 1600;
  var TOAST_MS = 1800;

  var SL = Object.freeze({
    docTitle: 'Domen Skomina · Študent računalništva (UL FRI)',
    docDesc: 'Sem Domen Skomina, študent računalništva na UL FRI. Oblikujem in izdelujem spletne strani ter z umetno inteligenco avtomatiziram vnos podatkov.',
    ogAlt: 'Domen Skomina, študent računalništva na UL FRI',
    navAbout: 'O meni',
    statusAvailable: 'Na voljo za nove projekte',
    tagline: 'Oblikujem in izdelujem spletne strani ter aplikacije. Z\u00a0AI avtomatiziram vnos podatkov iz e-pošte v preglednice.',
    aboutHeading: 'O meni',
    aboutLink: 'Moji projekti ↗',
    aboutStudiesTitle: 'Kaj programiram',
    aboutStudiesBody: 'Študiram računalništvo na UL\u00a0FRI (2.\u00a0letnik VSŠ). Delam z\u00a0Javo, Pythonom in SQL. Če recimo po e-pošti sprejemaš rezervacije, ti lahko izdelam orodje, ki iz vsakega sporočila v\u00a0preglednico vpiše datum in število gostov. Podatke preveriš, preden potrdiš rezervacijo.',
    aboutLifeTitle: 'Po predavanjih',
    aboutLifeBody: 'Več kot deset let sem treniral gimnastiko v\u00a0ŠD Partizan Renče. Na veliki prožni ponjavi sem bil tretji v\u00a0skupnem seštevku državnega pokala. Zdaj hodim v\u00a0fitnes. Pri nogometu navijam za Barcelono, v\u00a0MotoGP pa za Marca Márqueza.',
    aboutSetupTitle: 'Kako sem začel',
    aboutMaturaLink: 'Srednjo šolo sem končal kot zlati maturant',
    aboutSetupBefore: '. Prakso sem opravljal pri Slovenskih železnicah in prek programa Erasmus+ v\u00a0podjetju Carlos Criado v\u00a0Córdobi. Doma v\u00a0Oševljeku pri Novi Gorici skrbim za spletno stran naše družinske kleti ',
    aboutVinaLink: 'Vina Skomina',
    aboutSetupAfter: '.',
    ctaBody: 'Piši mi, kakšno stran potrebuješ ali kaj ti pri delu vzame preveč časa. S\u00a0podjetji in samostojnimi podjetniki po vsej Sloveniji sodelujem prek študentske napotnice.',
    ctaLabel: 'Kontakt',
    ctaPortfolio: 'Poglej projekte ↗',
    ctaMail: 'Napiši mi',
    skip: 'Preskoči na vsebino',
    archive: 'Vse objave',
    motion: 'Animacija prizme',
    toastCopied: 'E-poštni naslov kopiran',
    toastFailed: 'Kopiranje ni uspelo',
    langLabel: 'Izbira jezika',
    copyAria: 'Kopiraj e-poštni naslov'
  });

  var EN = Object.freeze({
    docTitle: 'Domen Skomina · Computer Science Student (UL FRI)',
    docDesc: 'I’m Domen Skomina, a computer science student at UL FRI. I design and build websites and can help you automate data entry with AI.',
    ogAlt: 'Domen Skomina, Computer Science student at UL FRI',
    navAbout: 'About',
    statusAvailable: 'Available for new projects',
    tagline: 'I design and build websites and apps. I use AI to automate data entry from emails into spreadsheets.',
    aboutHeading: 'About me',
    aboutLink: 'My projects ↗',
    aboutStudiesTitle: 'What I build',
    aboutStudiesBody: 'I’m a second-year computer science student at UL\u00a0FRI. I work with Java, Python and SQL. If you take bookings by email, I can build a tool that enters the date and number of guests into a spreadsheet. You check the details before confirming each booking.',
    aboutLifeTitle: 'After class',
    aboutLifeBody: 'I trained as a gymnast at ŠD Partizan Renče for over ten years and placed third overall in the national trampoline cup. These days I lift weights. I follow FC Barcelona and cheer for Marc Márquez in MotoGP.',
    aboutSetupTitle: 'How I got started',
    aboutMaturaLink: 'I graduated with honours',
    aboutSetupBefore: '. I interned at Slovenske železnice and joined Carlos Criado in Córdoba through Erasmus+. Back home in Oševljek near Nova Gorica, I look after the website for our family winery, ',
    aboutVinaLink: 'Vina Skomina',
    aboutSetupAfter: '.',
    ctaBody: 'Tell me about the website you need or a task that takes up too much of your time. I work with companies and sole traders across Slovenia through the student work referral system.',
    ctaLabel: 'Contact',
    ctaPortfolio: 'View projects ↗',
    ctaMail: 'Email me',
    skip: 'Skip to content',
    archive: 'All posts (Slovenian)',
    motion: 'Prism animation',
    toastCopied: 'Email address copied',
    toastFailed: 'Copy failed',
    langLabel: 'Language',
    copyAria: 'Copy email address'
  });

  var I18N = Object.freeze({ sl: SL, en: EN });
  var LOCALES = Object.freeze({ sl: 'sl_SI', en: 'en_US' });
  var toastTimer = 0;
  var copiedTimer = 0;

  function readStoredLang() {
    try {
      var stored = window.localStorage.getItem(STORAGE_KEY);
      return stored === 'sl' || stored === 'en' ? stored : null;
    } catch (e) {
      return null;
    }
  }

  function storeLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* storage unavailable: language still applies for this session */
    }
  }

  function detectLang() {
    var stored = readStoredLang();
    if (stored) return stored;
    return 'sl';
  }

  function applyText(data) {
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var value = data[el.getAttribute('data-i18n')];
      if (value) el.textContent = value;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var value = data[el.getAttribute('data-i18n-aria')];
      if (value) el.setAttribute('aria-label', value);
    });
  }

  function setMeta(selector, attr, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute(attr, value);
  }

  function applyMeta(lang, data) {
    document.documentElement.lang = lang;
    document.title = data.docTitle;
    setMeta('meta[name="description"]', 'content', data.docDesc);
    setMeta('meta[property="og:locale"]', 'content', LOCALES[lang]);
    setMeta('meta[property="og:title"]', 'content', data.docTitle);
    setMeta('meta[property="og:description"]', 'content', data.docDesc);
    setMeta('meta[name="twitter:title"]', 'content', data.docTitle);
    setMeta('meta[name="twitter:description"]', 'content', data.docDesc);
    setMeta('meta[property="og:image:alt"]', 'content', data.ogAlt);
    setMeta('meta[name="twitter:image:alt"]', 'content', data.ogAlt);
  }

  function applyButtons(lang) {
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function currentData() {
    return I18N[document.documentElement.lang] || SL;
  }

  function setLanguage(lang) {
    var safe = I18N[lang] ? lang : 'sl';
    var data = I18N[safe];
    applyMeta(safe, data);
    applyText(data);
    applyButtons(safe);
    storeLang(safe);
  }

  function legacyCopy(text) {
    var input = document.createElement('input');
    input.value = text;
    input.setAttribute('readonly', '');
    input.style.position = 'fixed';
    input.style.opacity = '0';
    document.body.appendChild(input);
    input.select();
    var ok = false;
    try {
      ok = document.execCommand('copy');
    } catch (e) {
      ok = false;
    }
    document.body.removeChild(input);
    return ok;
  }

  function writeClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      return navigator.clipboard.writeText(text).then(
        function () { return true; },
        function () { return legacyCopy(text); }
      );
    }
    return Promise.resolve(legacyCopy(text));
  }

  function showToast(message) {
    var toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('show');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toast.classList.remove('show');
    }, TOAST_MS);
  }

  function flashCopyButton() {
    var btn = document.getElementById('copy-btn');
    if (!btn) return;
    btn.classList.add('copied');
    window.clearTimeout(copiedTimer);
    copiedTimer = window.setTimeout(function () {
      btn.classList.remove('copied');
    }, COPIED_MS);
  }

  function copyEmail() {
    var src = document.getElementById('email-str');
    var email = src ? (src.getAttribute('data-email') || src.textContent.trim()) : 'domen@skomina.si';
    if (!email) return;
    writeClipboard(email).then(function (ok) {
      if (ok) flashCopyButton();
      showToast(ok ? currentData().toastCopied : currentData().toastFailed);
    });
  }

  function isTypingTarget(el) {
    if (!el) return false;
    var tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function onKeydown(e) {
    if (e.repeat || e.defaultPrevented) return;
    var key = (e.key || '').toLowerCase();
    var plain = !e.metaKey && !e.ctrlKey && !e.altKey && !e.shiftKey;
    var inCard = e.target && e.target.closest && e.target.closest('.contact-card');
    if (plain && key === 'c' && inCard && !isTypingTarget(e.target)) copyEmail();
  }

  function bind(id, handler) {
    var el = document.getElementById(id);
    if (el) el.addEventListener('click', handler);
  }

  function init() {
    var year = document.getElementById('year');
    if (year) year.textContent = String(new Date().getFullYear());
    document.querySelectorAll('.lang-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        setLanguage(btn.getAttribute('data-lang'));
      });
    });
    bind('copy-btn', copyEmail);
    document.addEventListener('keydown', onKeydown);
    setLanguage(detectLang());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
