(function () {
  'use strict';

  var STORAGE_KEY = 'skomina_lang';
  var COPIED_MS = 1600;
  var TOAST_MS = 1800;

  var SL = Object.freeze({
    docTitle: 'Domen Skomina · Študent računalništva (UL FRI)',
    docDesc: 'Domen Skomina, študent 2. letnika računalništva na UL FRI iz okolice Nove Gorice. O meni, blog, projekti in kontakt.',
    ogAlt: 'Domen Skomina, študent računalništva na UL FRI',
    navAbout: 'O meni',
    statusAvailable: 'Na voljo za študentsko delo in projekte',
    tagline: 'Študiram računalništvo na UL\u00a0FRI (2.\u00a0letnik VSŠ). Doma sem iz Oševljeka pri Novi Gorici, med tednom v Ljubljani. Pišem kodo, treniram fitnes in gradim lastne projekte.',
    aboutHeading: 'O meni',
    aboutLink: 'Projekti na portfoliu ↗',
    aboutStudiesTitle: 'Študij & tehnologije',
    aboutStudiesBody: 'Na UL FRI (2. letnik VSŠ) letos poslušam AiPS1, Računalniško grafiko, Umetno inteligenco, Grafično oblikovanje in KPOV. Suveren sem v Javi, SQL in PL/SQL, redno delam z JS/TS, Pythonom, Linuxom in Dockerjem, trenutno pa raziskujem Rust, Go in agentic AI poteke dela.',
    aboutLifeTitle: 'Izven zaslona',
    aboutLifeBody: 'Več kot 10 let sem treniral gimnastiko v ŠD Partizan Renče (3. mesto v skupnem seštevku za državni pokal na veliki prožni ponjavi), zdaj pa skoraj 4 leta treniram fitnes po science-based pristopu. Spremljam FC Barcelono in MotoGP (Marc Márquez), opravljam izpit A2 za motor, občasno pa prižgem GTA VI.',
    aboutSetupTitle: 'Ozadje & oprema',
    aboutMaturaLink: 'Zlati maturant',
    aboutSetupBefore: ', izkušnje pa sem nabiral na praksah pri Slovenskih železnicah v Novi Gorici in prek Erasmus+ pri Carlos Criado v Córdobi v Španiji. Doma skrbim za spletno stran družinske kleti ',
    aboutVinaLink: 'Vina Skomina',
    aboutSetupAfter: ', vsak dan pa delam na MacBook Pro M4 z JetBrains orodji (IntelliJ IDEA, WebStorm, PyCharm) in terminalom.',
    ctaBody: 'Za sproščen pogovor, kodo ali študentsko sodelovanje prek napotnice mi piši na domen@skomina.si. Izbrane projekte najdeš na portfoliu.',
    ctaLabel: 'Kontakt',
    ctaPortfolio: 'Ogled portfolia ↗',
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
    docDesc: 'Domen Skomina, 2nd-year Computer Science student at UL FRI from near Nova Gorica, Slovenia. About me, blog, projects and contact.',
    ogAlt: 'Domen Skomina, Computer Science student at UL FRI',
    navAbout: 'About',
    statusAvailable: 'Available for student work & projects',
    tagline: '2nd-year CS student at UL\u00a0FRI. From Oševljek near Nova Gorica, in Ljubljana during the week. Coding, lifting, and building side projects.',
    aboutHeading: 'About me',
    aboutLink: 'Projects on portfolio ↗',
    aboutStudiesTitle: 'Studies & tech',
    aboutStudiesBody: '2nd-year FRI courses include Algorithms & Data Structures (AiPS1), Computer Graphics, AI, Graphic Design, and Network Security (KPOV). Confident in Java, SQL, and PL/SQL; working with JS/TS, Python, Linux, and Docker while exploring Rust, Go, and agentic AI workflows.',
    aboutLifeTitle: 'Outside the screen',
    aboutLifeBody: '10+ years of gymnastics at ŠD Partizan Renče (3rd overall in the national cup on trampoline) and ~4 years of science-based lifting. Into FC Barcelona and MotoGP (Marc Márquez), working on an A2 motorcycle license, and occasionally playing GTA VI.',
    aboutSetupTitle: 'Background & setup',
    aboutMaturaLink: 'Zlati maturant (gold honors)',
    aboutSetupBefore: ', internships at Slovenske železnice in Nova Gorica and Carlos Criado in Córdoba, Spain (Erasmus+). At home I maintain the website for our family winery ',
    aboutVinaLink: 'Vina Skomina',
    aboutSetupAfter: '; daily setup: MacBook Pro M4 with JetBrains (IntelliJ IDEA, WebStorm, PyCharm) and the terminal.',
    ctaBody: 'For a casual chat, code, or student work via referral, email me at domen@skomina.si. Selected projects are on my portfolio.',
    ctaLabel: 'Contact',
    ctaPortfolio: 'View portfolio ↗',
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
