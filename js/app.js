/* ============================================================================
   Modul Utama Aplikasi NETRA — Nalar Etis & Literasi Ruang Maya (Pure Vanilla JS)
   Mengelola routing, tampilan Beranda, Artikel, Kamus, Etika, Kuis, & Preferensi.
   ============================================================================ */
import { UI_TRANSLATIONS } from './data/terjemahan.js';
import { ETHICS_DATA } from './data/etika.js';
import { ARTICLES_DATA } from './data/artikel.js';
import { GLOSSARY_DATA } from './data/istilah.js';
import { QUIZ_DATA } from './data/kuis.js';
import { INLINE_ILLUSTRATIONS } from './data/ilustrasi.js';

(function () {
  'use strict';

  var Data = {
    UI_TRANSLATIONS: UI_TRANSLATIONS,
    ETHICS: ETHICS_DATA,
    ARTICLES: ARTICLES_DATA,
    GLOSSARY: GLOSSARY_DATA,
    QUIZ_QUESTIONS: QUIZ_DATA,
  };
  if (typeof window !== 'undefined') {
    window.LitDigitalData = Object.assign(window.LitDigitalData || {}, Data);
  }
  var Quiz = window.LitDigitalQuiz;
  var Firebase = window.LitDigitalFirebase;

  /* Ikon SVG Inline Baru — Editorial Geometric (stroke 1.6 seragam) */
  var ICONS = {
    sun: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2.5v2"></path><path d="M12 19.5v2"></path><path d="M2.5 12h2"></path><path d="M19.5 12h2"></path><path d="m5.3 5.3 1.4 1.4"></path><path d="m17.3 17.3 1.4 1.4"></path><path d="m18.7 5.3-1.4 1.4"></path><path d="m6.7 17.3-1.4 1.4"></path></svg>',
    moon: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a7.8 7.8 0 1 0 9.7 9.7Z"></path></svg>',
    sunThumb: '<svg class="icon-xs theme-icon-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2.5v2"></path><path d="M12 19.5v2"></path><path d="M2.5 12h2"></path><path d="M19.5 12h2"></path></svg>',
    moonThumb: '<svg class="icon-xs theme-icon-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 14.2A7.8 7.8 0 0 1 9.8 4.5a7.8 7.8 0 1 0 9.7 9.7Z"></path></svg>',
    shield: '<svg class="icon-sm popover-subhead-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4.5 6.2v5.6c0 4.6 3.1 8 7.5 9.2 4.4-1.2 7.5-4.6 7.5-9.2V6.2Z"></path></svg>',
    shieldCheck: '<svg class="icon-sm admin-shield-active" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3 4.5 6.2v5.6c0 4.6 3.1 8 7.5 9.2 4.4-1.2 7.5-4.6 7.5-9.2V6.2Z"></path><path d="m8.8 12.2 2.2 2.2 4.3-4.4"></path></svg>',
    bookOpen: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 4.5h11A2.5 2.5 0 0 1 18.5 7v12.5H7.5A2.5 2.5 0 0 0 5 21z"></path><path d="M8.5 8.5h6.5"></path><path d="M8.5 12h6.5"></path><path d="M8.5 15.5h4"></path></svg>',
    bookMarked: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4h13a1.5 1.5 0 0 1 1.5 1.5v13a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 18.5v-13A1.5 1.5 0 0 1 5.5 4Z"></path><path d="M9 4v7.5l3-2 3 2V4"></path></svg>',
    scale: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v16"></path><path d="M7.5 20h9"></path><path d="M4.5 8h15"></path><path d="m6 8-2.5 6h5z"></path><path d="m18 8-2.5 6h5z"></path></svg>',
    checkCircle: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3.5"></rect><path d="m8.5 12.2 2.4 2.4 4.8-5"></path></svg>',
    xCircle: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="3.5"></rect><path d="m9.5 9.5 5 5"></path><path d="m14.5 9.5-5 5"></path></svg>',
    arrowRight: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12h15"></path><path d="m13.5 6 6 6-6 6"></path></svg>',
    arrowLeft: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M19.5 12h-15"></path><path d="m10.5 6-6 6 6 6"></path></svg>',
    search: '<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.8-3.8"></path></svg>',
    x: '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M6 6l12 12"></path><path d="M18 6L6 18"></path></svg>',
    check: '<svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"></path></svg>',
    externalLink: '<svg class="icon-sm source-link-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5h5v5"></path><path d="M19 5 10.5 13.5"></path><path d="M18 14v4.5a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 18.5v-11A1.5 1.5 0 0 1 5.5 6H10"></path></svg>',
    trophy: '<svg class="lb-trophy-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4.5h10v5a5 5 0 0 1-10 0z"></path><path d="M7 6.5H4.5a2 2 0 0 0 0 4H7"></path><path d="M17 6.5h2.5a2 2 0 0 1 0 4H17"></path><path d="M12 14.5v5"></path><path d="M8.5 19.5h7"></path></svg>',
    trophySm: '<svg class="icon-sm icon-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4.5h10v5a5 5 0 0 1-10 0z"></path><path d="M7 6.5H4.5a2 2 0 0 0 0 4H7"></path><path d="M17 6.5h2.5a2 2 0 0 1 0 4H17"></path><path d="M12 14.5v5"></path><path d="M8.5 19.5h7"></path></svg>',
    medal: '<svg class="lb-medal-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="15" r="5"></circle><path d="M8.5 4h7l-1.5 6.5h-4z"></path></svg>',
    clock: '<svg class="lb-clock-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5V12l3 1.8"></path></svg>',
    clockSm: '<svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 7.5V12l3 1.8"></path></svg>',
    cloud: '<svg class="icon-xs lb-sync-cloud" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M7 18.5h10.2a4.3 4.3 0 0 0 .8-8.5A6 6 0 0 0 6.3 8.8 4.5 4.5 0 0 0 7 18.5Z"></path></svg>',
    hardDrive: '<svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="13" width="17" height="6.5" rx="2"></rect><path d="M5.5 13 7.5 6a1.5 1.5 0 0 1 1.4-1h6.2a1.5 1.5 0 0 1 1.4 1l2 7"></path><circle cx="7.5" cy="16.25" r="0.6" fill="currentColor"></circle></svg>',
    rotateCcw: '<svg class="icon-xs" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3L4.5 9"></path><path d="M4.5 4.5V9H9"></path></svg>',
    user: '<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"></circle><path d="M5 19.5c1.5-3.2 4.1-4.8 7-4.8s5.5 1.6 7 4.8"></path></svg>',
    userSm: '<svg class="icon-sm icon-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="3.5"></circle><path d="M5 19.5c1.5-3.2 4.1-4.8 7-4.8s5.5 1.6 7 4.8"></path></svg>',
    info: '<svg class="icon-sm icon-offset-top" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"></circle><path d="M12 11v5"></path><circle cx="12" cy="8" r="0.6" fill="currentColor"></circle></svg>',
  };

  var PALETTE_THEME_COLORS = {
    terracotta: { light: '#f6f3ec', dark: '#141210' },
    sage: { light: '#f3f5f1', dark: '#101512' },
    cobalt: { light: '#f4f5f7', dark: '#101218' },
    plum: { light: '#f6f3f6', dark: '#151116' },
    monochrome: { light: '#f5f5f4', dark: '#111111' },
  };

  /* State Aplikasi Global */
  var state = {
    user: null,
    theme: 'light',
    palette: 'terracotta',
    language: 'id',
    menuOpen: false,
    adminModalOpen: false,
    iosModalOpen: false,
    pageAnim: 'enter', /* 'enter' | 'forward' | 'backward' | 'none' */
    route: {
      page: 'beranda',
      articleId: null,
      termId: null,
      articlesTab: 'artikel',
    },
    glossarySearchQuery: '',
    selectedSilaIndex: 0,
    quiz: {
      selectedMode: 20,
      phase: 'setup', /* 'setup' | 'playing' | 'results' */
      drawnOrder: [],
      currentIndex: 0,
      answers: {},
      isAdvancing: false,
      isSubmittingScore: false,
      animateQuestion: false,
      elapsedSeconds: 0,
      isNewRecord: false,
      latestEntryId: null,
      latestRank: null,
      recordStatus: null,
      previousBestForPlayer: null,
      reviewFilter: 'all',
      confirmingResetMode: null,
    },
    boards: { 10: [], 15: [], 20: [] },
    syncMode: 'local',
    adminAuth: {
      adminUser: null,
      isAdmin: false,
      authLoading: false,
      authError: null,
    },
  };

  var quizTimerInterval = null;
  var quizAdvanceTimeout = null;
  var deferredInstallPrompt = null;
  var closeLayerTimers = new WeakMap();

  function prefersReducedMotion() {
    return Boolean(
      typeof window !== 'undefined' &&
        window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches
    );
  }

  function openAnimatedLayer(el) {
    if (!el) return;
    var existingTimer = closeLayerTimers.get(el);
    if (existingTimer) {
      window.clearTimeout(existingTimer);
      closeLayerTimers.delete(el);
    }
    el.classList.remove('is-closing');
    el.hidden = false;
  }

  function closeAnimatedLayer(el, durationMs) {
    if (!el || el.hidden) return;
    var existingTimer = closeLayerTimers.get(el);
    if (existingTimer) {
      window.clearTimeout(existingTimer);
      closeLayerTimers.delete(el);
    }
    if (prefersReducedMotion()) {
      el.classList.remove('is-closing');
      el.hidden = true;
      return;
    }
    el.classList.add('is-closing');
    var timerId = window.setTimeout(function () {
      closeLayerTimers.delete(el);
      el.classList.remove('is-closing');
      el.hidden = true;
    }, durationMs || 180);
    closeLayerTimers.set(el, timerId);
  }

  function getRouteDepth(route) {
    if (!route) return 0;
    if (route.page === 'beranda') return 0;
    if (route.page === 'artikel') {
      return route.articleId || route.termId ? 1.5 : 1;
    }
    if (route.page === 'etika') return 2;
    if (route.page === 'kuis') return 3;
    return 0;
  }

  function computePageTransition(prevRoute, nextRoute) {
    var prevDepth = getRouteDepth(prevRoute);
    var nextDepth = getRouteDepth(nextRoute);
    if (nextDepth > prevDepth) return 'forward';
    if (nextDepth < prevDepth) return 'backward';
    if (
      prevRoute &&
      nextRoute &&
      prevRoute.page === 'artikel' &&
      nextRoute.page === 'artikel' &&
      (prevRoute.articleId !== nextRoute.articleId ||
        prevRoute.termId !== nextRoute.termId)
    ) {
      return 'forward';
    }
    return 'none';
  }

  function getPageAnimClass() {
    if (state.pageAnim === 'forward') return 'page-enter-forward';
    if (state.pageAnim === 'backward') return 'page-enter-backward';
    if (state.pageAnim === 'enter') return 'page-enter';
    return '';
  }

  function isIosDevice() {
    var ua = navigator.userAgent || '';
    var isClassicIos = /iPad|iPhone|iPod/.test(ua);
    var isIpadOs =
      navigator.platform === 'MacIntel' &&
      typeof navigator.maxTouchPoints === 'number' &&
      navigator.maxTouchPoints > 1;
    return isClassicIos || isIpadOs;
  }

  function isStandaloneDisplayMode() {
    return Boolean(
      window.navigator.standalone === true ||
        (window.matchMedia &&
          window.matchMedia('(display-mode: standalone)').matches)
    );
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getT() {
    var dict = Data.UI_TRANSLATIONS || {};
    return dict[state.language] || dict.id;
  }

  function getArticles() {
    var map = Data.ARTICLES || {};
    return map[state.language] || map.id || [];
  }

  function getGlossary() {
    var map = Data.GLOSSARY || {};
    return map[state.language] || map.id || [];
  }

  function getEthicsData() {
    var e = Data.ETHICS || {};
    var lang = state.language;
    return {
      heroImage: (e.heroImage && (e.heroImage[lang] || e.heroImage.id)) || {
        src: 'assets/images/hero-literasi-light.svg',
        darkSrc: 'assets/images/hero-literasi-dark.svg',
        alt: '',
      },
      ethicsImage: (e.ethicsImage && (e.ethicsImage[lang] || e.ethicsImage.id)) || {
        src: 'assets/images/garuda-pancasila.webp',
        alt: '',
      },
      principles: (e.principles && (e.principles[lang] || e.principles.id)) || [],
      rights: (e.rights && (e.rights[lang] || e.rights.id)) || [],
      duties: (e.duties && (e.duties[lang] || e.duties.id)) || [],
    };
  }

  function getQuizPool() {
    var map = Data.QUIZ_QUESTIONS || {};
    return map[state.language] || map.id || [];
  }

  function findArticleById(list, id) {
    if (!id) return null;
    return (
      list.find(function (a) {
        return a.id === id;
      }) || null
    );
  }

  function findTermById(list, id) {
    if (!id) return null;
    return (
      list.find(function (g) {
        return g.id === id;
      }) || null
    );
  }

  /* Membaca parameter URL (?page=..., ?id=..., ?term=..., ?tab=..., ?autostart=1) */
  function readRouteFromUrl() {
    var params = new URLSearchParams(window.location.search);
    var requestedPage = params.get('page');
    var requestedArticleId = params.get('id');
    var requestedTermId = params.get('term');
    var requestedTab = params.get('tab') === 'istilah' ? 'istilah' : 'artikel';

    var articles = getArticles();
    var terms = getGlossary();

    if (requestedPage === 'artikel') {
      var validArticle = findArticleById(articles, requestedArticleId);
      if (validArticle) {
        return {
          page: 'artikel',
          articleId: validArticle.id,
          termId: null,
          articlesTab: 'artikel',
        };
      }
      var validTerm = findTermById(terms, requestedTermId);
      if (validTerm) {
        return {
          page: 'artikel',
          articleId: null,
          termId: validTerm.id,
          articlesTab: 'istilah',
        };
      }
      return {
        page: 'artikel',
        articleId: null,
        termId: null,
        articlesTab: requestedTab,
      };
    }

    if (
      requestedPage === 'beranda' ||
      requestedPage === 'etika' ||
      requestedPage === 'kuis'
    ) {
      return {
        page: requestedPage,
        articleId: null,
        termId: null,
        articlesTab: 'artikel',
      };
    }

    return {
      page: 'beranda',
      articleId: null,
      termId: null,
      articlesTab: 'artikel',
    };
  }

  function syncUrl(route, replaceOnly) {
    var url = new URL(window.location.href);
    url.searchParams.delete('autostart');

    if (route.page === 'beranda' && !route.articleId && !route.termId) {
      url.searchParams.delete('page');
      url.searchParams.delete('id');
      url.searchParams.delete('term');
      url.searchParams.delete('tab');
    } else {
      url.searchParams.set('page', route.page);
      if (route.page === 'artikel' && route.articleId) {
        url.searchParams.set('id', route.articleId);
        url.searchParams.delete('term');
        url.searchParams.delete('tab');
      } else if (route.page === 'artikel' && route.termId) {
        url.searchParams.delete('id');
        url.searchParams.set('term', route.termId);
        url.searchParams.delete('tab');
      } else if (route.page === 'artikel' && route.articlesTab === 'istilah') {
        url.searchParams.delete('id');
        url.searchParams.delete('term');
        url.searchParams.set('tab', 'istilah');
      } else {
        url.searchParams.delete('id');
        url.searchParams.delete('term');
        url.searchParams.delete('tab');
      }
    }

    if (replaceOnly) {
      window.history.replaceState(route, '', url.toString());
    } else {
      window.history.pushState(route, '', url.toString());
    }
  }

  /* --------------------------------------------------------------------------
     Helper Bingkai Ilustrasi (IllustratedFrame)
     -------------------------------------------------------------------------- */
  var inlineSvgInstanceCounter = 0;

  function renderInlineIllustrationSvg(rawSrc, altText, extraClass) {
    var template = INLINE_ILLUSTRATIONS && INLINE_ILLUSTRATIONS[rawSrc];
    if (!template) return '';
    inlineSvgInstanceCounter += 1;
    var prefix = 'ill' + inlineSvgInstanceCounter + '-';
    var uniqueSvg = template
      .replace(/\bid="([^"]+)"/g, 'id="' + prefix + '$1"')
      .replace(/url\(#([^)]+)\)/g, 'url(#' + prefix + '$1)');
    var cls = 'illustrated-svg' + (extraClass ? ' ' + extraClass : '');
    var a11yAttr = altText
      ? ' role="img" aria-label="' + escapeHtml(altText) + '"'
      : ' aria-hidden="true"';
    return uniqueSvg.replace(
      '<svg ',
      '<svg class="' + escapeHtml(cls) + '"' + a11yAttr + ' '
    );
  }

  function renderIllustratedFrameHtml(opts) {
    var rawSrc = opts.src || '';
    var src = escapeHtml(rawSrc);
    var darkSrc = opts.darkSrc ? escapeHtml(opts.darkSrc) : '';
    var alt = escapeHtml(opts.alt || '');
    var frameClass = opts.frameClass || '';
    var imgClass = opts.imgClass || '';
    var loadingAttr = opts.eager
      ? 'loading="eager" fetchpriority="high"'
      : 'loading="lazy"';

    var inlineSvg = renderInlineIllustrationSvg(rawSrc, opts.alt || '', imgClass);
    if (inlineSvg) {
      var heroModifier = darkSrc ? 'is-hero-frame ' : '';
      return (
        '<div class="illustrated-frame is-adaptive-svg ' +
        heroModifier +
        frameClass +
        '">' +
        inlineSvg +
        '</div>'
      );
    }

    if (darkSrc) {
      return (
        '<div class="illustrated-frame is-hero-frame ' +
        frameClass +
        '">' +
        '<img src="' +
        src +
        '" alt="' +
        alt +
        '" ' +
        loadingAttr +
        ' class="illustrated-img illustrated-img-light ' +
        imgClass +
        '" />' +
        '<img src="' +
        darkSrc +
        '" alt="' +
        alt +
        '" ' +
        loadingAttr +
        ' class="illustrated-img illustrated-img-dark ' +
        imgClass +
        '" />' +
        '</div>'
      );
    }

    return (
      '<div class="illustrated-frame ' +
      frameClass +
      '">' +
      '<img src="' +
      src +
      '" alt="' +
      alt +
      '" ' +
      loadingAttr +
      ' class="illustrated-img illustrated-img-auto ' +
      imgClass +
      '" />' +
      '</div>'
    );
  }

  /* --------------------------------------------------------------------------
     Sinkronisasi Tema, Palet Warna, Bahasa, & Header Shell
     -------------------------------------------------------------------------- */
  function applyPaletteToDocument() {
    var rootEl = document.documentElement;
    var activePalette = PALETTE_THEME_COLORS[state.palette]
      ? state.palette
      : 'terracotta';
    rootEl.setAttribute('data-palette', activePalette);

    var isDark = state.theme === 'dark';
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta && PALETTE_THEME_COLORS[activePalette]) {
      themeMeta.setAttribute(
        'content',
        isDark
          ? PALETTE_THEME_COLORS[activePalette].dark
          : PALETTE_THEME_COLORS[activePalette].light
      );
    }

    var t = getT();
    var paletteNames = (t && t.menu && t.menu.palettes) || {};
    var nameEl = document.getElementById('popover-palette-name');
    if (nameEl) {
      nameEl.textContent = paletteNames[activePalette] || activePalette;
    }

    var swatchButtons = document.querySelectorAll('[data-palette-btn]');
    swatchButtons.forEach(function (btn) {
      var code = btn.getAttribute('data-palette-btn');
      var isSelected = code === activePalette;
      btn.setAttribute('aria-pressed', isSelected ? 'true' : 'false');
      btn.classList.toggle('is-active', isSelected);
      if (paletteNames[code]) {
        btn.setAttribute('aria-label', paletteNames[code]);
        btn.setAttribute('title', paletteNames[code]);
      }
    });
  }

  function applyThemeToDocument() {
    var rootEl = document.documentElement;
    var isDark = state.theme === 'dark';
    if (isDark) {
      rootEl.classList.add('dark');
    } else {
      rootEl.classList.remove('dark');
    }

    applyPaletteToDocument();

    var t = getT();
    var onboardingThemeIcon = document.getElementById('onboarding-theme-icon');
    if (onboardingThemeIcon) {
      onboardingThemeIcon.innerHTML = isDark ? ICONS.sun : ICONS.moon;
    }

    var popoverBadge = document.getElementById('popover-theme-badge');
    if (popoverBadge) {
      popoverBadge.innerHTML = isDark ? ICONS.moon : ICONS.sun;
    }

    var popoverStatus = document.getElementById('popover-theme-status');
    if (popoverStatus && t) {
      popoverStatus.textContent = isDark ? t.menu.darkMode : t.menu.lightMode;
    }

    var popoverSwitch = document.getElementById('popover-theme-switch');
    if (popoverSwitch) {
      popoverSwitch.setAttribute('aria-checked', isDark ? 'true' : 'false');
      if (isDark) {
        popoverSwitch.classList.add('is-dark');
      } else {
        popoverSwitch.classList.remove('is-dark');
      }
    }

    var popoverThumb = document.getElementById('popover-theme-thumb');
    if (popoverThumb) {
      popoverThumb.innerHTML = isDark ? ICONS.moonThumb : ICONS.sunThumb;
    }
  }

  function applyShellTranslations() {
    var t = getT();
    if (!t) return;

    document.documentElement.lang = state.language;
    document.title = t.appTitle;

    /* Teks umum ber-atribut data-i18n */
    var mapping = {
      brandShort: t.brandShort,
      navHome: t.nav.home,
      navArticles: t.nav.articles,
      navEthics: t.nav.ethics,
      navQuiz: t.nav.quiz,
      footerBrand: t.footer.brand,
      footerSubtitle: t.footer.subtitle,
      footerCopyright: t.footer.copyright,
    };

    Object.keys(mapping).forEach(function (key) {
      var nodes = document.querySelectorAll('[data-i18n="' + key + '"]');
      nodes.forEach(function (el) {
        el.textContent = mapping[key];
      });
    });

    /* Onboarding */
    var obHeading = document.getElementById('onboarding-heading');
    if (obHeading) obHeading.textContent = t.onboarding.heading;
    var obDesc = document.getElementById('onboarding-desc');
    if (obDesc) obDesc.textContent = t.onboarding.description;
    var obLabel = document.getElementById('onboarding-name-label');
    if (obLabel) obLabel.textContent = t.onboarding.nameLabel;
    var obInput = document.getElementById('onboarding-name-input');
    if (obInput) obInput.placeholder = t.onboarding.namePlaceholder;
    var obSubmit = document.getElementById('onboarding-submit-text');
    if (obSubmit) obSubmit.textContent = t.onboarding.submitButton;
    var obThemeBtn = document.getElementById('onboarding-theme-btn');
    if (obThemeBtn) obThemeBtn.setAttribute('aria-label', t.menu.toggleThemeAria);

    /* Tombol Bahasa di Onboarding & Popover */
    var langButtons = document.querySelectorAll('[data-lang-btn]');
    langButtons.forEach(function (btn) {
      var code = btn.getAttribute('data-lang-btn');
      var active = code === state.language;
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
      if (active) {
        btn.classList.add('is-active');
      } else {
        btn.classList.remove('is-active');
      }
    });

    /* TopNav & Popover */
    var brandBtn = document.getElementById('brand-home-btn');
    if (brandBtn) brandBtn.setAttribute('aria-label', t.brandAriaLabel);

    var desktopNav = document.getElementById('desktop-nav');
    if (desktopNav) desktopNav.setAttribute('aria-label', t.nav.mainNavAria);

    var mobileNav = document.getElementById('mobile-nav');
    if (mobileNav) {
      mobileNav.setAttribute('aria-label', t.nav.mobileNavAria);
      var mobileBtns = mobileNav.querySelectorAll('[data-nav]');
      mobileBtns.forEach(function (btn) {
        var navId = btn.getAttribute('data-nav');
        if (navId === 'beranda') btn.setAttribute('aria-label', t.nav.home);
        if (navId === 'artikel') btn.setAttribute('aria-label', t.nav.articles);
        if (navId === 'etika') btn.setAttribute('aria-label', t.nav.ethics);
        if (navId === 'kuis') btn.setAttribute('aria-label', t.nav.quiz);
      });
    }

    var menuToggleBtn = document.getElementById('menu-toggle-btn');
    if (menuToggleBtn) {
      menuToggleBtn.setAttribute(
        'aria-label',
        state.menuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria
      );
    }

    var popover = document.getElementById('top-right-settings-popover');
    if (popover) popover.setAttribute('aria-label', t.menu.panelAriaLabel);

    var popUserLabel = document.getElementById('popover-user-label');
    if (popUserLabel) popUserLabel.textContent = t.menu.registeredUserLabel;

    var popUserName = document.getElementById('menu-user-name');
    if (popUserName) {
      popUserName.textContent = state.user ? state.user.name : '—';
    }

    var logoutBtn = document.getElementById('user-logout-btn');
    if (logoutBtn) {
      logoutBtn.setAttribute('title', t.menu.switchUserAria);
      logoutBtn.setAttribute('aria-label', t.menu.switchUserAria);
    }

    var popAppLabel = document.getElementById('popover-appearance-label');
    if (popAppLabel) popAppLabel.textContent = t.menu.appearanceLabel;

    var popSwitch = document.getElementById('popover-theme-switch');
    if (popSwitch) popSwitch.setAttribute('aria-label', t.menu.toggleThemeAria);

    var popPaletteLabel = document.getElementById('popover-palette-label');
    if (popPaletteLabel && t.menu.paletteLabel) {
      popPaletteLabel.textContent = t.menu.paletteLabel;
    }
    var popPaletteGroup = document.getElementById('popover-palette-group');
    if (popPaletteGroup && t.menu.paletteLabel) {
      popPaletteGroup.setAttribute('aria-label', t.menu.paletteLabel);
    }

    var popLangLabel = document.getElementById('popover-language-label');
    if (popLangLabel) popLangLabel.textContent = t.menu.languageLabel;

    var popAdminLabel = document.getElementById('popover-admin-label');
    if (popAdminLabel) popAdminLabel.textContent = t.menu.adminSectionLabel;

    var popAdminBadge = document.getElementById('popover-admin-badge');
    if (popAdminBadge) popAdminBadge.textContent = t.menu.adminActiveBadge;

    var offlineText = document.getElementById('offline-banner-text');
    if (offlineText) offlineText.textContent = t.offline.bannerText;

    var pwaBtn = document.getElementById('pwa-install-btn');
    if (pwaBtn) pwaBtn.setAttribute('aria-label', t.pwa.installBtnAria);
    var pwaLabel = document.getElementById('pwa-install-label');
    if (pwaLabel) pwaLabel.textContent = t.pwa.installBtn;

    /* Modal Panduan Install iOS */
    var iosTitle = document.getElementById('ios-install-title');
    if (iosTitle) iosTitle.textContent = t.pwa.modalTitle;
    var iosSub = document.getElementById('ios-install-subtitle');
    if (iosSub) iosSub.textContent = t.pwa.modalSubtitle;
    var iosCloseBtn = document.getElementById('ios-modal-close-btn');
    if (iosCloseBtn) iosCloseBtn.setAttribute('aria-label', t.pwa.closeAria);
    var iosGotItBtn = document.getElementById('ios-modal-gotit-btn');
    if (iosGotItBtn) iosGotItBtn.textContent = t.pwa.gotItBtn;
    var iosStepsEl = document.getElementById('ios-install-steps');
    if (iosStepsEl && Array.isArray(t.pwa.iosSteps)) {
      iosStepsEl.innerHTML = t.pwa.iosSteps
        .map(function (step, idx) {
          return (
            '<li class="modal-step-item">' +
            '<span class="modal-step-num">' +
            (idx + 1) +
            '.</span>' +
            '<span>' +
            escapeHtml(step) +
            '</span>' +
            '</li>'
          );
        })
        .join('');
    }

    applyThemeToDocument();
    renderAdminUi();
  }

  function clearAdminHashFromUrl() {
    if (
      typeof window !== 'undefined' &&
      window.location.hash &&
      window.location.hash.toLowerCase() === '#admin'
    ) {
      var url = new URL(window.location.href);
      url.hash = '';
      window.history.replaceState(window.history.state, '', url.toString());
    }
  }

  function setAdminModalOpen(nextOpen, shouldClearHash) {
    var modal = document.getElementById('admin-login-modal');
    state.adminModalOpen = Boolean(nextOpen);
    if (state.adminModalOpen) {
      setMenuOpen(false);
      setIosModalOpen(false);
      renderAdminUi();
      openAnimatedLayer(modal);
    } else {
      closeAnimatedLayer(modal, 180);
      if (Firebase && typeof Firebase.clearAuthError === 'function') {
        Firebase.clearAuthError();
      }
      if (shouldClearHash !== false) {
        clearAdminHashFromUrl();
      }
    }
  }

  function setIosModalOpen(nextOpen) {
    var modal = document.getElementById('ios-install-modal');
    state.iosModalOpen = Boolean(nextOpen);
    if (state.iosModalOpen) {
      setMenuOpen(false);
      openAnimatedLayer(modal);
    } else {
      closeAnimatedLayer(modal, 180);
    }
  }

  function checkAdminHash() {
    if (
      typeof window !== 'undefined' &&
      window.location.hash &&
      window.location.hash.toLowerCase() === '#admin'
    ) {
      setAdminModalOpen(true);
    }
  }

  function renderAdminUi() {
    var t = getT();
    if (!t) return;

    var isEn = state.language === 'en';
    var auth = state.adminAuth;
    var isAdminActive = Boolean(auth.isAdmin && auth.adminUser);

    /* 1. Bagian Admin pada Menu Pojok Kanan Atas (HANYA tampil saat Admin Aktif) */
    var popoverSection = document.getElementById('popover-admin-section');
    var shieldEl = document.getElementById('popover-admin-shield');
    var emailEl = document.getElementById('popover-admin-email');
    var logoutBtn = document.getElementById('admin-logout-btn');
    var logoutLabel = document.getElementById('admin-logout-label');

    if (popoverSection) {
      popoverSection.hidden = !isAdminActive;
    }
    if (shieldEl) {
      shieldEl.innerHTML = ICONS.shieldCheck;
    }
    if (isAdminActive) {
      if (emailEl) emailEl.textContent = auth.adminUser.email || '';
      if (logoutBtn) logoutBtn.disabled = Boolean(auth.authLoading);
      if (logoutLabel) logoutLabel.textContent = t.menu.adminLogoutBtn;
    }

    /* 2. Modal Login Admin Khusus (#admin) */
    var modalShield = document.getElementById('admin-modal-shield');
    var modalTitle = document.getElementById('admin-modal-title');
    var modalSub = document.getElementById('admin-modal-subtitle');
    var modalXBtn = document.getElementById('admin-modal-x-btn');
    var modalCloseBtn = document.getElementById('admin-modal-close-btn');
    var modalActivePanel = document.getElementById('admin-modal-active-panel');
    var modalActiveBadge = document.getElementById('admin-modal-active-badge');
    var modalActiveEmail = document.getElementById('admin-modal-active-email');
    var modalLogoutBtn = document.getElementById('admin-modal-logout-btn');
    var modalLogoutLabel = document.getElementById('admin-modal-logout-label');
    var modalLoginPanel = document.getElementById('admin-modal-login-panel');
    var loginBtn = document.getElementById('admin-login-btn');
    var loginLabel = document.getElementById('admin-login-label');
    var errorEl = document.getElementById('admin-auth-error');

    if (modalShield) {
      modalShield.innerHTML = isAdminActive ? ICONS.shieldCheck : ICONS.shield;
    }
    if (modalTitle) {
      modalTitle.textContent = t.menu.adminSectionLabel;
    }
    if (modalSub) {
      modalSub.textContent = isEn
        ? 'Sign in with a registered Admin Google account to manage and reset the NETRA quiz leaderboards.'
        : 'Masuk dengan akun Google Admin terdaftar untuk mengelola dan mereset papan skor NETRA.';
    }
    if (modalXBtn) {
      modalXBtn.setAttribute(
        'aria-label',
        isEn ? 'Close admin access dialog' : 'Tutup jendela akses admin'
      );
    }
    if (modalCloseBtn) {
      modalCloseBtn.textContent = isEn ? 'Close' : 'Tutup';
    }
    if (modalActiveBadge) {
      modalActiveBadge.textContent = t.menu.adminActiveBadge;
    }

    if (isAdminActive) {
      if (modalActivePanel) modalActivePanel.hidden = false;
      if (modalLoginPanel) modalLoginPanel.hidden = true;
      if (modalActiveEmail) modalActiveEmail.textContent = auth.adminUser.email || '';
      if (modalLogoutBtn) modalLogoutBtn.disabled = Boolean(auth.authLoading);
      if (modalLogoutLabel) modalLogoutLabel.textContent = t.menu.adminLogoutBtn;
    } else {
      if (modalActivePanel) modalActivePanel.hidden = true;
      if (modalLoginPanel) modalLoginPanel.hidden = false;
      if (loginBtn) loginBtn.disabled = Boolean(auth.authLoading);
      if (loginLabel) {
        loginLabel.textContent = auth.authLoading
          ? t.menu.adminLoggingIn
          : t.menu.adminLoginBtn;
      }
    }

    if (errorEl) {
      if (!auth.authError) {
        closeAnimatedLayer(errorEl, 160);
      } else {
        if (auth.authError === 'not-configured') {
          errorEl.textContent = t.menu.adminErrorNotConfigured;
        } else if (auth.authError === 'not-authorized') {
          errorEl.textContent = t.menu.adminErrorNotAuthorized;
        } else if (auth.authError === 'popup-closed') {
          errorEl.textContent = t.menu.adminErrorPopupClosed;
        } else {
          errorEl.textContent = t.menu.adminErrorNetwork;
        }
        openAnimatedLayer(errorEl);
      }
    }
  }

  function updateNavActiveIndicators() {
    var activePage = state.route.page;
    var navBtns = document.querySelectorAll('[data-nav]');
    navBtns.forEach(function (btn) {
      var pageId = btn.getAttribute('data-nav');
      var isActive = pageId === activePage;
      if (isActive) {
        btn.classList.add('is-active');
        btn.setAttribute('aria-current', 'page');
      } else {
        btn.classList.remove('is-active');
        btn.removeAttribute('aria-current');
      }
    });
  }

  function setMenuOpen(nextOpen) {
    state.menuOpen = Boolean(nextOpen);
    var t = getT();
    var btn = document.getElementById('menu-toggle-btn');
    var iconOpen = document.getElementById('menu-icon-open');
    var iconClose = document.getElementById('menu-icon-close');
    var popover = document.getElementById('top-right-settings-popover');

    if (btn) {
      btn.setAttribute('aria-expanded', state.menuOpen ? 'true' : 'false');
      if (t) {
        btn.setAttribute(
          'aria-label',
          state.menuOpen ? t.nav.closeMenuAria : t.nav.openMenuAria
        );
      }
      if (state.menuOpen) {
        btn.classList.add('is-open');
      } else {
        btn.classList.remove('is-open');
      }
    }
    if (iconOpen) iconOpen.hidden = state.menuOpen;
    if (iconClose) iconClose.hidden = !state.menuOpen;
    if (popover) {
      if (state.menuOpen) {
        openAnimatedLayer(popover);
      } else {
        closeAnimatedLayer(popover, 170);
      }
    }
  }

  /* --------------------------------------------------------------------------
     1. Render Halaman Beranda (HomeView)
     -------------------------------------------------------------------------- */
  function renderHomeView() {
    var t = getT();
    var articlesCount = getArticles().length;
    var glossaryCount = getGlossary().length;
    var ethicsData = getEthicsData();
    var heroImage = ethicsData.heroImage;

    var pillars = [
      {
        id: 'artikel',
        step: '01',
        spanClass: 'is-wide',
        title: t.home.card1Title,
        description: t.home.card1Description,
        ctaLabel: t.home.card1Action(articlesCount),
        icon: ICONS.bookOpen,
      },
      {
        id: 'istilah',
        step: '02',
        spanClass: 'is-narrow',
        title: t.home.card2Title,
        description: t.home.card2Description,
        ctaLabel: t.home.card2Action(glossaryCount),
        icon: ICONS.bookMarked,
      },
      {
        id: 'etika',
        step: '03',
        spanClass: 'is-narrow',
        title: t.home.card3Title,
        description: t.home.card3Description,
        ctaLabel: t.home.card3Action,
        icon: ICONS.scale,
      },
      {
        id: 'kuis',
        step: '04',
        spanClass: 'is-wide is-emphasis',
        title: t.home.card4Title,
        description: t.home.card4Description,
        ctaLabel: t.home.card4Action,
        icon: ICONS.checkCircle,
      },
    ];

    var paragraphsHtml = t.home.aboutParagraphs
      .map(function (p) {
        return '<p class="about-paragraph">' + escapeHtml(p) + '</p>';
      })
      .join('');

    var pillarsHtml = pillars
      .map(function (pillar) {
        return (
          '<article class="pillar-card ' +
          pillar.spanClass +
          '">' +
          '<div class="min-w-0">' +
          '<div class="pillar-top">' +
          '<span class="pillar-step">' +
          escapeHtml(pillar.step) +
          '</span>' +
          '<div class="pillar-icon-box" aria-hidden="true">' +
          pillar.icon +
          '</div>' +
          '</div>' +
          '<h3 class="pillar-title">' +
          escapeHtml(pillar.title) +
          '</h3>' +
          '<p class="pillar-desc">' +
          escapeHtml(pillar.description) +
          '</p>' +
          '</div>' +
          '<div class="pillar-footer">' +
          '<button type="button" class="pillar-cta" data-action="pillar" data-pillar="' +
          escapeHtml(pillar.id) +
          '">' +
          '<span class="truncate">' +
          escapeHtml(pillar.ctaLabel) +
          '</span>' +
          ICONS.arrowRight +
          '</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    return (
      '<div class="home-stack ' +
      getPageAnimClass() +
      '">' +
      '<section aria-labelledby="beranda-heading" class="hero-masthead">' +
      '<div class="hero-grid">' +
      '<div class="hero-head-col hero-stagger-1">' +
      '<h1 id="beranda-heading" class="hero-title">' +
      escapeHtml(t.home.heroTitle) +
      '</h1>' +
      '</div>' +
      '<div class="hero-art-col hero-stagger-2">' +
      renderIllustratedFrameHtml({
        src: heroImage.src,
        darkSrc: heroImage.darkSrc,
        alt: heroImage.alt,
        imgClass: 'hero-art-img',
        eager: true,
      }) +
      '</div>' +
      '<p class="hero-desc hero-stagger-3">' +
      escapeHtml(t.home.heroDescription) +
      '</p>' +
      '</div>' +
      '</section>' +
      '<section aria-labelledby="about-heading" class="about-editorial" data-reveal>' +
      '<header class="about-editorial-header">' +
      '<p class="eyebrow-text">' +
      escapeHtml(t.home.aboutEyebrow) +
      '</p>' +
      '<h2 id="about-heading" class="about-heading">' +
      escapeHtml(t.home.aboutHeading) +
      '</h2>' +
      '</header>' +
      '<div class="about-paragraphs">' +
      paragraphsHtml +
      '</div>' +
      '</section>' +
      '<section aria-labelledby="pilar-heading" class="pillars-section" data-reveal>' +
      '<div class="section-intro">' +
      '<p class="eyebrow-text">' +
      escapeHtml(t.home.featuresEyebrow) +
      '</p>' +
      '<h2 id="pilar-heading" class="section-heading">' +
      escapeHtml(t.home.featuresHeading) +
      '</h2>' +
      '</div>' +
      '<div class="pillars-grid">' +
      pillarsHtml +
      '</div>' +
      '</section>' +
      '</div>'
    );
  }

  /* --------------------------------------------------------------------------
     2. Render Halaman Artikel & Kamus Istilah (ArticlesView)
     -------------------------------------------------------------------------- */
  function renderGlossaryCardsSectionHtml(skipReveal) {
    var t = getT();
    var allTerms = getGlossary();
    var filteredTerms = Quiz.filterGlossaryTerms(
      allTerms,
      state.glossarySearchQuery
    );
    var shouldSkipReveal =
      Boolean(skipReveal) || state.glossarySearchQuery.trim().length > 0;

    if (filteredTerms.length === 0) {
      return (
        '<section aria-live="polite" class="empty-search-card">' +
        '<h2 class="empty-search-title">' +
        escapeHtml(t.articles.noTermTitle) +
        '</h2>' +
        '<p class="empty-search-desc">' +
        escapeHtml(t.articles.noTermDesc) +
        '</p>' +
        '<button type="button" class="btn-primary empty-search-reset" data-action="reset-glossary-search">' +
        escapeHtml(t.articles.resetSearch) +
        '</button>' +
        '</section>'
      );
    }

    var cardsHtml = filteredTerms
      .map(function (item) {
        var originalIdx =
          allTerms.findIndex(function (g) {
            return g.id === item.id;
          }) + 1;
        var numStr = String(originalIdx).padStart(2, '0') + '.';
        var ariaLabel =
          t.articles.exploreTermBtn + ': ' + item.term;

        return (
          '<article class="glossary-card"' +
          (shouldSkipReveal ? '' : ' data-reveal') +
          '>' +
          '<div class="min-w-0">' +
          '<div class="card-meta-row">' +
          '<span class="card-meta-category">' +
          escapeHtml(item.category) +
          '</span>' +
          '</div>' +
          '<h2 class="card-title-numbered">' +
          '<span class="card-number-prefix">' +
          escapeHtml(numStr) +
          '</span>' +
          escapeHtml(item.term) +
          '</h2>' +
          '<p class="glossary-card-def">' +
          escapeHtml(item.definition) +
          '</p>' +
          '<p class="glossary-meta-summary">' +
          escapeHtml(
            t.articles.termMetaSummary(
              (item.variants || []).length,
              (item.sources || []).length
            )
          ) +
          '</p>' +
          '</div>' +
          '<div class="card-cta-wrap">' +
          '<button type="button" class="card-cta-btn" data-action="open-term" data-term-id="' +
          escapeHtml(item.id) +
          '" aria-label="' +
          escapeHtml(ariaLabel) +
          '">' +
          '<span class="truncate">' +
          escapeHtml(t.articles.exploreTermBtn) +
          '</span>' +
          ICONS.arrowRight +
          '</button>' +
          '</div>' +
          '</article>'
        );
      })
      .join('');

    return (
      '<section aria-label="' +
      escapeHtml(t.articles.tabGlossary) +
      '" class="cards-grid-2-3">' +
      cardsHtml +
      '</section>'
    );
  }

  function renderArticlesTabPanelHtml(activeTab) {
    var t = getT();
    var articles = getArticles();
    var allTerms = getGlossary();
    var filteredTerms = Quiz.filterGlossaryTerms(
      allTerms,
      state.glossarySearchQuery
    );

    if (activeTab === 'artikel') {
      var articleCardsHtml = articles
        .map(function (article, idx) {
          var numStr = String(idx + 1).padStart(2, '0');
          var ariaLabel = t.articles.readArticleBtn + ': ' + article.title;
          var isFeatured = idx === 0;
          return (
            '<article class="article-card ' +
            (isFeatured ? 'is-featured' : '') +
            '"' +
            (isFeatured ? '' : ' data-reveal') +
            '>' +
            renderIllustratedFrameHtml({
              src: article.imageSrc,
              alt: article.imageAlt,
              frameClass: 'article-card-media',
              imgClass: 'article-card-media-img',
              eager: isFeatured,
            }) +
            '<div class="article-card-body">' +
            '<div class="min-w-0">' +
            '<div class="card-meta-row">' +
            '<span class="card-number-prefix">' +
            escapeHtml(numStr) +
            '</span>' +
            '<span class="card-meta-category">' +
            escapeHtml(article.category) +
            '</span>' +
            '</div>' +
            '<h2 class="card-title-numbered">' +
            escapeHtml(article.title) +
            '</h2>' +
            '<p class="article-card-summary">' +
            escapeHtml(article.summary) +
            '</p>' +
            '</div>' +
            '<div class="card-cta-wrap">' +
            '<button type="button" class="card-cta-btn" data-action="open-article" data-article-id="' +
            escapeHtml(article.id) +
            '" aria-label="' +
            escapeHtml(ariaLabel) +
            '">' +
            '<span class="truncate">' +
            escapeHtml(t.articles.readArticleBtn) +
            '</span>' +
            ICONS.arrowRight +
            '</button>' +
            '</div>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');

      return (
        '<div role="tabpanel" id="panel-artikel" aria-labelledby="tab-artikel" class="tab-panel-enter">' +
        '<section aria-label="' +
        escapeHtml(t.articles.tabArticles) +
        '" class="cards-grid-2-3">' +
        articleCardsHtml +
        '</section>' +
        '</div>'
      );
    }

    /* Tab Kamus Istilah */
    var clearBtnHtml =
      state.glossarySearchQuery.length > 0
        ? '<button type="button" id="glossary-clear-btn" class="search-clear-btn" data-action="reset-glossary-search" aria-label="' +
          escapeHtml(t.articles.resetSearch) +
          '">' +
          ICONS.x +
          '</button>'
        : '';

    return (
      '<div role="tabpanel" id="panel-istilah" aria-labelledby="tab-istilah" class="glossary-panel-stack tab-panel-enter">' +
      '<section aria-label="' +
      escapeHtml(t.articles.searchAriaLabel) +
      '" class="search-card">' +
      '<div class="search-card-top">' +
      '<label for="cari-istilah" class="search-card-label">' +
      escapeHtml(t.articles.searchAriaLabel) +
      '</label>' +
      '<span id="glossary-count-badge" class="search-card-count">' +
      escapeHtml(t.articles.termCount(filteredTerms.length, allTerms.length)) +
      '</span>' +
      '</div>' +
      '<div class="search-input-wrap" id="glossary-search-wrap">' +
      '<span class="search-icon-left" aria-hidden="true">' +
      ICONS.search +
      '</span>' +
      '<input id="cari-istilah" type="search" value="' +
      escapeHtml(state.glossarySearchQuery) +
      '" placeholder="' +
      escapeHtml(t.articles.searchPlaceholder) +
      '" class="search-input" />' +
      clearBtnHtml +
      '</div>' +
      '</section>' +
      '<div id="glossary-results-region">' +
      renderGlossaryCardsSectionHtml() +
      '</div>' +
      '</div>'
    );
  }

  function renderArticlesView() {
    var t = getT();
    var activeTab = state.route.articlesTab === 'istilah' ? 'istilah' : 'artikel';

    var headingText =
      activeTab === 'artikel'
        ? t.articles.headingArticles
        : t.articles.headingGlossary;
    var subtitleText =
      activeTab === 'artikel'
        ? t.articles.subtitleArticles
        : t.articles.subtitleGlossary;

    var tabHeaderHtml =
      '<section aria-labelledby="artikel-heading" class="articles-header-block">' +
      '<div class="articles-intro">' +
      '<p class="eyebrow-text-md">' +
      escapeHtml(t.articles.eyebrow) +
      '</p>' +
      '<h1 id="artikel-heading" class="page-title">' +
      escapeHtml(headingText) +
      '</h1>' +
      '<p id="articles-page-subtitle" class="page-subtitle">' +
      escapeHtml(subtitleText) +
      '</p>' +
      '</div>' +
      '<div role="tablist" aria-label="' +
      escapeHtml(t.articles.eyebrow) +
      '" class="articles-tablist">' +
      '<div aria-hidden="true" class="articles-tab-track">' +
      '<div id="articles-tab-indicator" data-testid="articles-tab-indicator" class="articles-tab-indicator ' +
      (activeTab === 'istilah' ? 'is-glossary' : '') +
      '"></div>' +
      '</div>' +
      '<button type="button" role="tab" id="tab-artikel" aria-selected="' +
      (activeTab === 'artikel' ? 'true' : 'false') +
      '" aria-controls="panel-artikel" data-action="switch-articles-tab" data-tab="artikel" class="articles-tab-btn ' +
      (activeTab === 'artikel' ? 'is-active' : '') +
      '">' +
      escapeHtml(t.articles.tabArticles) +
      '</button>' +
      '<button type="button" role="tab" id="tab-istilah" aria-selected="' +
      (activeTab === 'istilah' ? 'true' : 'false') +
      '" aria-controls="panel-istilah" data-action="switch-articles-tab" data-tab="istilah" class="articles-tab-btn ' +
      (activeTab === 'istilah' ? 'is-active' : '') +
      '">' +
      escapeHtml(t.articles.tabGlossary) +
      '</button>' +
      '</div>' +
      '</section>';

    return (
      '<div class="articles-stack ' +
      getPageAnimClass() +
      '">' +
      tabHeaderHtml +
      '<div id="articles-tab-panel-host">' +
      renderArticlesTabPanelHtml(activeTab) +
      '</div>' +
      '</div>'
    );
  }

  /* Ganti Tab Artikel <-> Kamus langsung di DOM agar indikator geser & animasi panel halus */
  function switchArticlesTabInDom(nextTab) {
    var t = getT();
    state.route = {
      page: 'artikel',
      articleId: null,
      termId: null,
      articlesTab: nextTab,
    };
    syncUrl(state.route, true);

    var headingEl = document.getElementById('artikel-heading');
    var subtitleEl = document.getElementById('articles-page-subtitle');
    var indicatorEl = document.getElementById('articles-tab-indicator');
    var tabArtikel = document.getElementById('tab-artikel');
    var tabIstilah = document.getElementById('tab-istilah');
    var panelHost = document.getElementById('articles-tab-panel-host');

    if (!panelHost) {
      renderCurrentPage(false);
      return;
    }

    if (headingEl) {
      headingEl.textContent =
        nextTab === 'artikel'
          ? t.articles.headingArticles
          : t.articles.headingGlossary;
    }
    if (subtitleEl) {
      subtitleEl.textContent =
        nextTab === 'artikel'
          ? t.articles.subtitleArticles
          : t.articles.subtitleGlossary;
    }
    if (indicatorEl) {
      if (nextTab === 'istilah') {
        indicatorEl.classList.add('is-glossary');
      } else {
        indicatorEl.classList.remove('is-glossary');
      }
    }
    if (tabArtikel) {
      var artActive = nextTab === 'artikel';
      tabArtikel.setAttribute('aria-selected', artActive ? 'true' : 'false');
      tabArtikel.classList.toggle('is-active', artActive);
    }
    if (tabIstilah) {
      var termActive = nextTab === 'istilah';
      tabIstilah.setAttribute('aria-selected', termActive ? 'true' : 'false');
      tabIstilah.classList.toggle('is-active', termActive);
    }

    panelHost.innerHTML = renderArticlesTabPanelHtml(nextTab);
    initScrollReveal();
  }

  /* --------------------------------------------------------------------------
     3. Render Detail Artikel (ArticleDetailView)
     -------------------------------------------------------------------------- */
  function renderArticleDetailView(article) {
    var t = getT();
    var articles = getArticles();
    var articleIndex =
      articles.findIndex(function (a) {
        return a.id === article.id;
      }) + 1;
    var otherArticles = articles
      .filter(function (a) {
        return a.id !== article.id;
      })
      .slice(0, 4);

    var paragraphsHtml = (article.paragraphs || [])
      .map(function (p) {
        return '<p class="detail-paragraph">' + escapeHtml(p) + '</p>';
      })
      .join('');

    var checklistHtml = (article.checklist || [])
      .map(function (item) {
        return (
          '<li class="checklist-item">' +
          '<span class="checklist-badge" aria-hidden="true">' +
          ICONS.check +
          '</span>' +
          '<span>' +
          escapeHtml(item) +
          '</span>' +
          '</li>'
        );
      })
      .join('');

    var sourcesHtml = '';
    if (article.sources && article.sources.length > 0) {
      var sourceItems = article.sources
        .map(function (s) {
          return (
            '<li>' +
            '<a href="' +
            escapeHtml(s.url) +
            '" target="_blank" rel="noopener noreferrer" class="source-link-card">' +
            '<div class="min-w-0">' +
            '<p class="source-link-title">' +
            escapeHtml(s.title) +
            '</p>' +
            '<p class="source-link-pub">' +
            escapeHtml(s.publisher) +
            '</p>' +
            '<p class="source-link-url">' +
            escapeHtml(s.url) +
            '</p>' +
            '</div>' +
            ICONS.externalLink +
            '</a>' +
            '</li>'
          );
        })
        .join('');

      sourcesHtml =
        '<section aria-labelledby="sumber-referensi-heading" class="sources-section">' +
        '<h2 id="sumber-referensi-heading" class="sources-title">' +
        escapeHtml(t.articleDetail.sourcesTitle) +
        '</h2>' +
        '<p class="sources-subtitle">' +
        escapeHtml(t.articleDetail.sourcesSubtitle) +
        '</p>' +
        '<ul class="sources-list">' +
        sourceItems +
        '</ul>' +
        '</section>';
    }

    var relatedHtml = '';
    if (otherArticles.length > 0) {
      var relatedCards = otherArticles
        .map(function (item) {
          var ariaLabel = t.articleDetail.readArticleBtn + ': ' + item.title;
          return (
            '<article class="related-card">' +
            '<div>' +
            '<p class="related-card-meta">' +
            '<span class="card-meta-category">' +
            escapeHtml(item.category) +
            '</span>' +
            '</p>' +
            '<h3 class="related-card-title">' +
            escapeHtml(item.title) +
            '</h3>' +
            '</div>' +
            '<div class="related-card-cta">' +
            '<button type="button" class="btn-secondary-soft" data-action="open-article" data-article-id="' +
            escapeHtml(item.id) +
            '" aria-label="' +
            escapeHtml(ariaLabel) +
            '">' +
            '<span>' +
            escapeHtml(t.articleDetail.readArticleBtn) +
            '</span>' +
            ICONS.arrowRight +
            '</button>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');

      relatedHtml =
        '<section aria-labelledby="artikel-lainnya-heading" class="related-section">' +
        '<div>' +
        '<p class="eyebrow-text-md">' +
        escapeHtml(t.articleDetail.relatedEyebrow) +
        '</p>' +
        '<h2 id="artikel-lainnya-heading" class="related-heading">' +
        escapeHtml(t.articleDetail.relatedHeading) +
        '</h2>' +
        '</div>' +
        '<div class="related-grid">' +
        relatedCards +
        '</div>' +
        '</section>';
    }

    return (
      '<div class="detail-container ' +
      getPageAnimClass() +
      '">' +
      '<div>' +
      '<button type="button" class="back-btn" data-action="back-to-articles">' +
      ICONS.arrowLeft +
      '<span>' +
      escapeHtml(t.articleDetail.backToList) +
      '</span>' +
      '</button>' +
      '</div>' +
      '<article class="detail-card">' +
      '<header class="detail-header">' +
      '<div class="detail-meta">' +
      '<span class="detail-meta-badge">' +
      escapeHtml(
        t.articleDetail.articleBadgePrefix +
          ' ' +
          String(articleIndex).padStart(2, '0')
      ) +
      '</span>' +
      '<span aria-hidden="true">·</span>' +
      '<span>' +
      escapeHtml(article.category) +
      '</span>' +
      '</div>' +
      '<h1 class="detail-title">' +
      escapeHtml(article.title) +
      '</h1>' +
      '<p class="detail-lead">' +
      escapeHtml(article.summary) +
      '</p>' +
      '</header>' +
      '<div class="detail-media-wrap">' +
      renderIllustratedFrameHtml({
        src: article.imageSrc,
        alt: article.imageAlt,
        frameClass: 'detail-media-frame',
        imgClass: 'article-card-media-img',
      }) +
      '</div>' +
      '<div class="detail-body">' +
      paragraphsHtml +
      '</div>' +
      '<section aria-labelledby="checklist-heading" class="checklist-box">' +
      '<h2 id="checklist-heading" class="detail-subheading">' +
      escapeHtml(article.checklistTitle) +
      '</h2>' +
      '<ul class="checklist-list">' +
      checklistHtml +
      '</ul>' +
      '</section>' +
      sourcesHtml +
      '</article>' +
      relatedHtml +
      '</div>'
    );
  }

  /* --------------------------------------------------------------------------
     4. Render Detail Kamus Istilah (GlossaryDetailView)
     -------------------------------------------------------------------------- */
  function renderGlossaryDetailView(term) {
    var t = getT();
    var terms = getGlossary();
    var termIndex =
      terms.findIndex(function (g) {
        return g.id === term.id;
      }) + 1;
    var otherTerms = terms
      .filter(function (g) {
        return g.id !== term.id;
      })
      .slice(0, 4);

    var overviewHtml = (term.overview || [])
      .map(function (p) {
        return '<p class="detail-paragraph">' + escapeHtml(p) + '</p>';
      })
      .join('');

    var variantsHtml = '';
    if (term.variants && term.variants.length > 0) {
      var variantCards = term.variants
        .map(function (v, idx) {
          var numStr = String(idx + 1).padStart(2, '0') + '.';
          return (
            '<div class="variant-card">' +
            '<h3 class="variant-title">' +
            '<span class="card-number-prefix">' +
            escapeHtml(numStr) +
            '</span>' +
            escapeHtml(v.name) +
            '</h3>' +
            '<p class="variant-desc">' +
            escapeHtml(v.description) +
            '</p>' +
            '</div>'
          );
        })
        .join('');

      variantsHtml =
        '<section aria-labelledby="variants-heading" class="variants-section">' +
        '<h2 id="variants-heading" class="detail-subheading">' +
        escapeHtml(term.variantsTitle) +
        '</h2>' +
        '<div class="variants-list">' +
        variantCards +
        '</div>' +
        '</section>';
    }

    var casesHtml = '';
    if (term.realCases && term.realCases.length > 0) {
      var caseItems = term.realCases
        .map(function (c, idx) {
          return (
            '<li class="cases-item">' +
            '<span class="cases-num">' +
            (idx + 1) +
            '</span>' +
            '<span>' +
            escapeHtml(c) +
            '</span>' +
            '</li>'
          );
        })
        .join('');

      casesHtml =
        '<section aria-labelledby="real-cases-heading" class="cases-box">' +
        '<h2 id="real-cases-heading" class="detail-subheading">' +
        escapeHtml(term.realCasesTitle) +
        '</h2>' +
        '<ul class="cases-list">' +
        caseItems +
        '</ul>' +
        '</section>';
    }

    var tipsHtml = (term.preventionTips || [])
      .map(function (tip) {
        return (
          '<li class="checklist-item">' +
          '<span class="checklist-badge" aria-hidden="true">' +
          ICONS.check +
          '</span>' +
          '<span>' +
          escapeHtml(tip) +
          '</span>' +
          '</li>'
        );
      })
      .join('');

    var sourcesHtml = '';
    if (term.sources && term.sources.length > 0) {
      var sourceItems = term.sources
        .map(function (s) {
          return (
            '<li>' +
            '<a href="' +
            escapeHtml(s.url) +
            '" target="_blank" rel="noopener noreferrer" class="source-link-card">' +
            '<div class="min-w-0">' +
            '<p class="source-link-title">' +
            escapeHtml(s.title) +
            '</p>' +
            '<p class="source-link-pub">' +
            escapeHtml(s.publisher) +
            '</p>' +
            '<p class="source-link-url">' +
            escapeHtml(s.url) +
            '</p>' +
            '</div>' +
            ICONS.externalLink +
            '</a>' +
            '</li>'
          );
        })
        .join('');

      sourcesHtml =
        '<section aria-labelledby="glossary-sources-heading" class="sources-section">' +
        '<h2 id="glossary-sources-heading" class="sources-title">' +
        escapeHtml(t.glossaryDetail.sourcesTitle) +
        '</h2>' +
        '<p class="sources-subtitle">' +
        escapeHtml(t.glossaryDetail.sourcesSubtitle) +
        '</p>' +
        '<ul class="sources-list">' +
        sourceItems +
        '</ul>' +
        '</section>';
    }

    var relatedHtml = '';
    if (otherTerms.length > 0) {
      var relatedCards = otherTerms
        .map(function (item) {
          var ariaLabel = t.glossaryDetail.exploreTermBtn + ': ' + item.term;
          return (
            '<article class="related-card">' +
            '<div>' +
            '<p class="related-card-meta">' +
            '<span class="card-meta-category">' +
            escapeHtml(item.category) +
            '</span>' +
            '</p>' +
            '<h3 class="related-card-title">' +
            escapeHtml(item.term) +
            '</h3>' +
            '<p class="related-card-def">' +
            escapeHtml(item.definition) +
            '</p>' +
            '</div>' +
            '<div class="related-card-cta">' +
            '<button type="button" class="btn-secondary-soft" data-action="open-term" data-term-id="' +
            escapeHtml(item.id) +
            '" aria-label="' +
            escapeHtml(ariaLabel) +
            '">' +
            '<span>' +
            escapeHtml(t.glossaryDetail.exploreTermBtn) +
            '</span>' +
            ICONS.arrowRight +
            '</button>' +
            '</div>' +
            '</article>'
          );
        })
        .join('');

      relatedHtml =
        '<section aria-labelledby="istilah-lainnya-heading" class="related-section">' +
        '<div>' +
        '<p class="eyebrow-text-md">' +
        escapeHtml(t.glossaryDetail.relatedEyebrow) +
        '</p>' +
        '<h2 id="istilah-lainnya-heading" class="related-heading">' +
        escapeHtml(t.glossaryDetail.relatedHeading) +
        '</h2>' +
        '</div>' +
        '<div class="related-grid">' +
        relatedCards +
        '</div>' +
        '</section>';
    }

    return (
      '<div class="detail-container ' +
      getPageAnimClass() +
      '">' +
      '<div>' +
      '<button type="button" class="back-btn" data-action="back-to-glossary">' +
      ICONS.arrowLeft +
      '<span>' +
      escapeHtml(t.glossaryDetail.backToGlossary) +
      '</span>' +
      '</button>' +
      '</div>' +
      '<article class="detail-card">' +
      '<header class="detail-header">' +
      '<div class="detail-meta">' +
      '<span class="detail-meta-badge">' +
      escapeHtml(
        t.glossaryDetail.termBadgePrefix +
          ' ' +
          String(termIndex).padStart(2, '0')
      ) +
      '</span>' +
      '<span aria-hidden="true">·</span>' +
      '<span>' +
      escapeHtml(term.category) +
      '</span>' +
      '</div>' +
      '<h1 class="detail-title">' +
      escapeHtml(term.term) +
      '</h1>' +
      '<p class="detail-lead">' +
      escapeHtml(term.definition) +
      '</p>' +
      '</header>' +
      '<section aria-labelledby="overview-heading" class="detail-overview">' +
      '<h2 id="overview-heading" class="detail-subheading">' +
      escapeHtml(t.glossaryDetail.overviewHeading) +
      '</h2>' +
      overviewHtml +
      '</section>' +
      variantsHtml +
      casesHtml +
      '<section aria-labelledby="prevention-heading" class="checklist-box">' +
      '<h2 id="prevention-heading" class="detail-subheading">' +
      escapeHtml(t.glossaryDetail.preventionHeading) +
      '</h2>' +
      '<ul class="checklist-list">' +
      tipsHtml +
      '</ul>' +
      '</section>' +
      sourcesHtml +
      '</article>' +
      relatedHtml +
      '</div>'
    );
  }

  /* --------------------------------------------------------------------------
     5. Render Halaman Etika Digital & Pancasila (EthicsView)
     -------------------------------------------------------------------------- */
  function renderEthicsView() {
    var t = getT();
    var ethicsData = getEthicsData();
    var principles = ethicsData.principles;
    var rights = ethicsData.rights;
    var duties = ethicsData.duties;
    var ethicsImage = ethicsData.ethicsImage;
    var activeIdx = state.selectedSilaIndex;
    var currentSila = principles[activeIdx] || principles[0];

    var tabsHtml = principles
      .map(function (item, idx) {
        var isSelected = idx === activeIdx;
        var mobileLabel =
          state.language === 'en' ? 'P' + item.number : item.shortLabel;
        var numBadge = String(item.number).padStart(2, '0');
        return (
          '<button type="button" role="tab" id="sila-tab-' +
          item.number +
          '" aria-selected="' +
          (isSelected ? 'true' : 'false') +
          '" aria-controls="sila-panel-' +
          item.number +
          '" data-action="select-sila" data-sila-idx="' +
          idx +
          '" class="pancasila-tab-btn ' +
          (isSelected ? 'is-active' : '') +
          '">' +
          '<span class="sila-label-mobile">' +
          escapeHtml(mobileLabel) +
          '</span>' +
          '<span class="sila-label-desktop">' +
          '<span class="sila-tab-num">' +
          escapeHtml(numBadge) +
          '</span>' +
          '<span class="sila-tab-copy">' +
          '<span class="sila-tab-short">' +
          escapeHtml(item.shortLabel) +
          '</span>' +
          '<span class="sila-tab-preview">' +
          escapeHtml(item.silaTitle) +
          '</span>' +
          '</span>' +
          '</span>' +
          '</button>'
        );
      })
      .join('');

    var slidesHtml = principles
      .map(function (sila, idx) {
        var isActive = idx === activeIdx;
        return (
          '<div class="pancasila-slide ' +
          (isActive ? 'is-active' : '') +
          '" aria-hidden="' +
          (!isActive ? 'true' : 'false') +
          '" data-sila-slide="' +
          idx +
          '">' +
          '<div>' +
          '<p class="sila-kicker">' +
          escapeHtml(t.ethics.silaOfFive(sila.number)) +
          '</p>' +
          '<h3 class="sila-title">' +
          escapeHtml(sila.silaTitle) +
          '</h3>' +
          '<p class="sila-value">' +
          escapeHtml(sila.digitalValue) +
          '</p>' +
          '</div>' +
          '<p class="sila-explanation">' +
          escapeHtml(sila.explanation) +
          '</p>' +
          '<div class="sila-app-box">' +
          '<p class="sila-app-label">' +
          escapeHtml(sila.applicationLabel) +
          '</p>' +
          '<p class="sila-app-text">' +
          escapeHtml(sila.applicationText) +
          '</p>' +
          '</div>' +
          '</div>'
        );
      })
      .join('');

    var renderCivicItems = function (items) {
      return items
        .map(function (item) {
          return (
            '<div class="civic-item">' +
            '<h4 class="civic-item-title">' +
            '<span class="civic-item-num">' +
            escapeHtml(item.number) +
            '</span>' +
            escapeHtml(item.title) +
            '</h4>' +
            '<p class="civic-item-desc">' +
            escapeHtml(item.description) +
            '</p>' +
            '<p class="civic-item-scenario">' +
            '<span class="civic-scenario-label">' +
            escapeHtml(item.scenarioLabel) +
            ': </span>' +
            escapeHtml(item.scenarioText) +
            '</p>' +
            '</div>'
          );
        })
        .join('');
    };

    return (
      '<div class="ethics-stack ' +
      getPageAnimClass() +
      '">' +
      '<section aria-labelledby="etika-heading" class="ethics-hero-card">' +
      '<div class="hero-grid">' +
      '<div class="hero-head-col">' +
      '<p class="eyebrow-text">' +
      escapeHtml(t.ethics.eyebrow) +
      '</p>' +
      '<h1 id="etika-heading" class="hero-title ethics-hero-title">' +
      escapeHtml(t.ethics.heading) +
      '</h1>' +
      '</div>' +
      '<div class="hero-art-col">' +
      renderIllustratedFrameHtml({
        src: ethicsImage.src,
        darkSrc: ethicsImage.darkSrc,
        alt: ethicsImage.alt,
        frameClass: 'ethics-hero-frame',
        imgClass: 'ethics-hero-img',
        eager: true,
      }) +
      '</div>' +
      '<p class="hero-desc">' +
      escapeHtml(t.ethics.subtitle) +
      '</p>' +
      '</div>' +
      '</section>' +
      '<section aria-labelledby="pancasila-heading" class="ethics-section">' +
      '<div class="section-intro">' +
      '<p class="eyebrow-text-md">' +
      escapeHtml(t.ethics.pancasilaEyebrow) +
      '</p>' +
      '<h2 id="pancasila-heading" class="ethics-section-heading">' +
      escapeHtml(t.ethics.pancasilaHeading) +
      '</h2>' +
      '<p class="ethics-section-desc">' +
      escapeHtml(t.ethics.pancasilaSubtitle) +
      '</p>' +
      '</div>' +
      '<div class="pancasila-card">' +
      '<div role="tablist" aria-label="' +
      escapeHtml(t.ethics.selectPrincipleAria) +
      '" class="pancasila-tablist">' +
      '<div aria-hidden="true" class="pancasila-tab-track">' +
      '<div id="pancasila-tab-indicator" data-testid="pancasila-tab-indicator" class="pancasila-tab-indicator" style="transform:translateX(' +
      activeIdx * 100 +
      '%)"></div>' +
      '</div>' +
      tabsHtml +
      '</div>' +
      '<div role="tabpanel" id="sila-panel-' +
      (currentSila ? currentSila.number : 1) +
      '" aria-labelledby="sila-tab-' +
      (currentSila ? currentSila.number : 1) +
      '" class="pancasila-panel">' +
      '<div id="pancasila-carousel-track" data-testid="pancasila-carousel-track" class="pancasila-carousel-track" style="transform:translateX(-' +
      activeIdx * 100 +
      '%)">' +
      slidesHtml +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '<section aria-labelledby="hak-kewajiban-heading" class="ethics-section" data-reveal>' +
      '<div class="section-intro">' +
      '<p class="eyebrow-text-md">' +
      escapeHtml(t.ethics.civicEyebrow) +
      '</p>' +
      '<h2 id="hak-kewajiban-heading" class="ethics-section-heading">' +
      escapeHtml(t.ethics.civicHeading) +
      '</h2>' +
      '<p class="ethics-section-desc">' +
      escapeHtml(t.ethics.civicSubtitle) +
      '</p>' +
      '</div>' +
      '<div class="civic-grid">' +
      '<div class="civic-card is-rights">' +
      '<h3 class="civic-card-title">' +
      escapeHtml(t.ethics.rightsTitle) +
      '</h3>' +
      '<p class="civic-card-sub">' +
      escapeHtml(t.ethics.rightsSubtitle) +
      '</p>' +
      '<div class="civic-items">' +
      renderCivicItems(rights) +
      '</div>' +
      '</div>' +
      '<div class="civic-card is-duties">' +
      '<h3 class="civic-card-title">' +
      escapeHtml(t.ethics.dutiesTitle) +
      '</h3>' +
      '<p class="civic-card-sub">' +
      escapeHtml(t.ethics.dutiesSubtitle) +
      '</p>' +
      '<div class="civic-items">' +
      renderCivicItems(duties) +
      '</div>' +
      '</div>' +
      '</div>' +
      '</section>' +
      '</div>'
    );
  }

  /* Update Sila aktif tanpa merender ulang seluruh halaman agar animasi geser halus */
  function updateActiveSilaInDom(nextIdx) {
    state.selectedSilaIndex = nextIdx;
    var indicator = document.getElementById('pancasila-tab-indicator');
    if (indicator) {
      indicator.style.transform = 'translateX(' + nextIdx * 100 + '%)';
    }
    var track = document.getElementById('pancasila-carousel-track');
    if (track) {
      track.style.transform = 'translateX(-' + nextIdx * 100 + '%)';
    }
    var tabBtns = document.querySelectorAll('[data-action="select-sila"]');
    tabBtns.forEach(function (btn) {
      var idx = Number(btn.getAttribute('data-sila-idx'));
      var selected = idx === nextIdx;
      btn.setAttribute('aria-selected', selected ? 'true' : 'false');
      if (selected) {
        btn.classList.add('is-active');
      } else {
        btn.classList.remove('is-active');
      }
    });
    var slides = document.querySelectorAll('[data-sila-slide]');
    slides.forEach(function (slide) {
      var idx = Number(slide.getAttribute('data-sila-slide'));
      var active = idx === nextIdx;
      slide.setAttribute('aria-hidden', !active ? 'true' : 'false');
      if (active) {
        slide.classList.add('is-active');
      } else {
        slide.classList.remove('is-active');
      }
    });
    var panel = document.querySelector('.pancasila-panel');
    if (panel) {
      var silaNumber = nextIdx + 1;
      panel.id = 'sila-panel-' + silaNumber;
      panel.setAttribute('aria-labelledby', 'sila-tab-' + silaNumber);
    }
  }

  /* --------------------------------------------------------------------------
     6. Render Komponen Kartu Leaderboard & Halaman Kuis (QuizLeaderboard & QuizView)
     -------------------------------------------------------------------------- */
  function renderLeaderboardCardHtml(opts) {
    var t = getT();
    var mode = opts.mode;
    var entries = (opts.entries || []).slice(0, 10);
    var compact = Boolean(opts.compact);
    var highlightId = opts.highlightEntryId || null;
    var isAdmin = Boolean(state.adminAuth.isAdmin);
    var isConfirming = state.quiz.confirmingResetMode === mode;
    var headingId = 'leaderboard-heading-' + mode;

    var syncIcon = state.syncMode === 'cloud' ? ICONS.cloud : ICONS.hardDrive;
    var syncLabel =
      state.syncMode === 'cloud'
        ? t.leaderboard.cloudLabel
        : t.leaderboard.localLabel;

    var adminResetHtml = '';
    if (isAdmin && entries.length > 0) {
      if (isConfirming) {
        adminResetHtml =
          '<div class="lb-admin-bar">' +
          '<span class="lb-confirm-text">' +
          escapeHtml(t.leaderboard.confirmResetLabel) +
          '</span>' +
          '<button type="button" class="lb-confirm-yes" data-testid="leaderboard-reset-confirm-' +
          mode +
          '" data-action="lb-reset-confirm" data-mode="' +
          mode +
          '">' +
          escapeHtml(t.leaderboard.confirmYes) +
          '</button>' +
          '<button type="button" class="lb-confirm-cancel" data-action="lb-reset-cancel" data-mode="' +
          mode +
          '">' +
          escapeHtml(t.leaderboard.confirmCancel) +
          '</button>' +
          '</div>';
      } else {
        adminResetHtml =
          '<div class="lb-admin-bar">' +
          '<button type="button" class="lb-reset-btn" data-testid="leaderboard-reset-trigger-' +
          mode +
          '" data-action="lb-reset-trigger" data-mode="' +
          mode +
          '">' +
          ICONS.rotateCcw +
          '<span>' +
          escapeHtml(t.leaderboard.resetBtn) +
          '</span>' +
          '</button>' +
          '</div>';
      }
    }

    var bodyHtml = '';
    if (entries.length === 0) {
      bodyHtml =
        '<div class="lb-empty-box">' +
        '<p class="lb-empty-title">' +
        escapeHtml(t.leaderboard.emptyTitle) +
        '</p>' +
        '<p class="lb-empty-desc">' +
        escapeHtml(t.leaderboard.emptyDescMode(mode)) +
        '</p>' +
        '</div>';
    } else {
      var rowsHtml = entries
        .map(function (entry, idx) {
          var rank = idx + 1;
          var isHighlighted = highlightId && entry.id === highlightId;
          var rankClass =
            rank === 1
              ? 'lb-rank-1'
              : rank === 2
              ? 'lb-rank-2'
              : rank === 3
              ? 'lb-rank-3'
              : '';
          var rankContent = rank <= 3 ? ICONS.medal : '#' + rank;
          var youBadge = isHighlighted
            ? '<span class="lb-you-badge">(' +
              escapeHtml(t.leaderboard.youBadge) +
              ')</span>'
            : '';
          var extraMeta = !compact
            ? '<span aria-hidden="true">·</span><span>' +
              escapeHtml(t.leaderboard.rankLabel + ' #' + rank) +
              '</span>'
            : '';
          var pctHtml = !compact
            ? '<p class="lb-score-pct">' +
              entry.percentage +
              '% ' +
              escapeHtml(t.leaderboard.correctWord) +
              '</p>'
            : '';

          return (
            '<li data-testid="leaderboard-row-' +
            mode +
            '" class="lb-row ' +
            (isHighlighted ? 'is-highlighted' : '') +
            '">' +
            '<div class="lb-row-left">' +
            '<span class="lb-rank-badge ' +
            rankClass +
            '" aria-label="' +
            escapeHtml(t.leaderboard.rankLabel + ' ' + rank) +
            '">' +
            rankContent +
            '</span>' +
            '<div class="flex-1-min">' +
            '<p class="lb-player-name">' +
            escapeHtml(entry.playerName) +
            youBadge +
            '</p>' +
            '<p class="lb-meta-row">' +
            '<span class="lb-time-chip">' +
            ICONS.clock +
            escapeHtml(Quiz.formatDuration(entry.durationSeconds)) +
            '</span>' +
            extraMeta +
            '</p>' +
            '</div>' +
            '</div>' +
            '<div class="lb-score-col">' +
            '<p class="lb-score-val">' +
            entry.score +
            '/' +
            entry.totalQuestions +
            '</p>' +
            pctHtml +
            '</div>' +
            '</li>'
          );
        })
        .join('');

      bodyHtml =
        '<ol aria-label="' +
        escapeHtml(t.leaderboard.titleForMode(mode)) +
        '" class="lb-list">' +
        rowsHtml +
        '</ol>';
    }

    return (
      '<section aria-labelledby="' +
      headingId +
      '" data-testid="leaderboard-card-' +
      mode +
      '" class="lb-card ' +
      (compact ? 'is-compact' : '') +
      '">' +
      '<div class="lb-header">' +
      '<div class="flex-1-min">' +
      '<div class="lb-kicker-row">' +
      '<span>' +
      escapeHtml(t.leaderboard.topTenTag) +
      '</span>' +
      '<span class="lb-kicker-dot" aria-hidden="true">·</span>' +
      '<span class="lb-sync-badge">' +
      syncIcon +
      '<span class="truncate">' +
      escapeHtml(syncLabel) +
      '</span>' +
      '</span>' +
      '</div>' +
      '<h3 id="' +
      headingId +
      '" class="lb-title">' +
      escapeHtml(t.leaderboard.titleForMode(mode)) +
      '</h3>' +
      (!compact
        ? '<p class="lb-subtitle">' +
          escapeHtml(t.leaderboard.subtitle) +
          '</p>'
        : '') +
      '</div>' +
      '<div class="lb-trophy-box" aria-hidden="true">' +
      ICONS.trophy +
      '</div>' +
      '</div>' +
      adminResetHtml +
      bodyHtml +
      '</section>'
    );
  }

  function getActiveQuizQuestions() {
    var pool = getQuizPool();
    var drawn = state.quiz.drawnOrder;
    if (!drawn || drawn.length === 0) return [];
    var lookup = new Map();
    pool.forEach(function (q) {
      lookup.set(q.id, q);
    });
    var result = [];
    drawn.forEach(function (item) {
      var found = lookup.get(item.id);
      if (!found) return;
      var optMap = new Map();
      (found.options || []).forEach(function (o) {
        optMap.set(o.id, o);
      });
      var orderedOpts = (item.optionIds || [])
        .map(function (id) {
          return optMap.get(id);
        })
        .filter(Boolean);
      result.push(
        Object.assign({}, found, {
          options:
            orderedOpts.length === found.options.length
              ? orderedOpts
              : found.options,
        })
      );
    });
    return result;
  }

  function renderQuizView() {
    var t = getT();
    var qState = state.quiz;
    var selectedMode = qState.selectedMode;
    var phase = qState.phase;
    var currentModeBoard = state.boards[selectedMode] || [];
    var topEntryForMode = currentModeBoard[0] || null;
    var activePlayerName = state.user ? state.user.name : 'Peserta';
    var pool = getQuizPool();

    var topChipHtml = '';
    if (topEntryForMode && phase !== 'results') {
      topChipHtml =
        '<span class="quiz-dot-sep" aria-hidden="true">·</span>' +
        '<span class="quiz-top-score-chip">' +
        ICONS.trophySm +
        escapeHtml(t.quiz.statBestScore) +
        ': <strong>' +
        topEntryForMode.score +
        '/' +
        selectedMode +
        ' (' +
        escapeHtml(Quiz.formatDuration(topEntryForMode.durationSeconds)) +
        ')</strong>' +
        '</span>';
    }

    var subtitleText =
      phase === 'setup'
        ? t.quiz.subtitle
        : phase === 'playing'
        ? t.quiz.autoAdvanceHint
        : t.quiz.reviewSubtitle;

    var headerHtml =
      '<section aria-labelledby="kuis-heading" class="quiz-header-block">' +
      (topChipHtml
        ? '<div class="quiz-eyebrow-row">' + topChipHtml + '</div>'
        : '') +
      '<h1 id="kuis-heading" class="quiz-heading">' +
      escapeHtml(t.quiz.heading) +
      '</h1>' +
      '<p class="quiz-subtitle">' +
      escapeHtml(subtitleText) +
      '</p>' +
      '</section>';

    if (phase === 'setup') {
      var modeBtnsHtml = Quiz.QUIZ_MODES.map(function (mode) {
        var active = selectedMode === mode;
        var modeBest = (state.boards[mode] && state.boards[mode][0]) || null;
        var bestHtml = modeBest
          ? '<span class="quiz-mode-best">#1: ' +
            modeBest.score +
            '/' +
            mode +
            ' · ' +
            escapeHtml(Quiz.formatDuration(modeBest.durationSeconds)) +
            '</span>'
          : '';
        return (
          '<button type="button" role="radio" aria-checked="' +
          (active ? 'true' : 'false') +
          '" data-testid="quiz-mode-btn-' +
          mode +
          '" data-action="select-quiz-mode" data-mode="' +
          mode +
          '" class="quiz-mode-btn ' +
          (active ? 'is-active' : '') +
          '">' +
          '<span class="quiz-mode-title">' +
          escapeHtml(t.quiz.modeOptionLabel(mode)) +
          '</span>' +
          '<span class="quiz-mode-desc">' +
          escapeHtml(t.quiz.modeOptionDesc(mode)) +
          '</span>' +
          bestHtml +
          '</button>'
        );
      }).join('');

      var adminNoticeHtml = state.adminAuth.isAdmin
        ? '<span class="admin-notice-pill">' +
          ICONS.shieldCheck +
          '<span>' +
          escapeHtml(t.quiz.adminActiveNotice) +
          '</span>' +
          '</span>'
        : '';

      return (
        '<div class="quiz-stack ' +
        getPageAnimClass() +
        '">' +
        headerHtml +
        '<div class="quiz-setup-stack">' +
        '<section aria-label="' +
        escapeHtml(t.quiz.readyCardTitle) +
        '" class="quiz-setup-card">' +
        '<div class="quiz-setup-desk">' +
        '<div class="quiz-setup-left">' +
        '<p class="eyebrow-text">' +
        escapeHtml(t.quiz.readyCardEyebrow) +
        '</p>' +
        '<h2 class="quiz-setup-title">' +
        escapeHtml(t.quiz.readyCardTitle) +
        '</h2>' +
        '<div class="quiz-player-box">' +
        '<div class="quiz-player-row">' +
        '<div class="quiz-player-avatar" aria-hidden="true">' +
        ICONS.user +
        '</div>' +
        '<div class="min-w-0">' +
        '<p class="quiz-player-label">' +
        escapeHtml(t.quiz.activePlayerLabel) +
        '</p>' +
        '<p data-testid="locked-quiz-player-name" class="quiz-player-name">' +
        escapeHtml(activePlayerName) +
        '</p>' +
        '</div>' +
        '</div>' +
        '<p class="quiz-player-note">' +
        escapeHtml(t.quiz.lockedPlayerNote) +
        '</p>' +
        '</div>' +
        '<div class="quiz-mode-block">' +
        '<p class="quiz-mode-label">' +
        escapeHtml(t.quiz.modeSelectLabel) +
        '</p>' +
        '<div role="radiogroup" aria-label="' +
        escapeHtml(t.quiz.modeSelectLabel) +
        '" class="quiz-mode-grid">' +
        modeBtnsHtml +
        '</div>' +
        '</div>' +
        '</div>' +
        '<div class="quiz-setup-right">' +
        '<div class="quiz-stats-strip">' +
        '<div class="quiz-stat-cell">' +
        '<p class="quiz-stat-val quiz-stat-val-accent">' +
        selectedMode +
        '</p>' +
        '<p class="quiz-stat-label">' +
        escapeHtml(t.quiz.statQuestions) +
        '</p>' +
        '</div>' +
        '<div class="quiz-stat-cell quiz-stat-mid">' +
        '<p class="quiz-stat-val">' +
        pool.length +
        '</p>' +
        '<p class="quiz-stat-label">' +
        escapeHtml(t.quiz.statBank) +
        '</p>' +
        '</div>' +
        '<div class="quiz-stat-cell">' +
        '<p class="quiz-stat-val">' +
        (topEntryForMode ? topEntryForMode.score + '/' + selectedMode : '—') +
        '</p>' +
        '<p class="quiz-stat-label">' +
        escapeHtml(
          topEntryForMode
            ? Quiz.formatDuration(topEntryForMode.durationSeconds)
            : t.quiz.statBestScore
        ) +
        '</p>' +
        '</div>' +
        '</div>' +
        '<button type="button" data-testid="quiz-start-btn" data-action="start-quiz-session" class="btn-accent btn-full quiz-start-btn">' +
        '<span>' +
        escapeHtml(t.quiz.startButton(selectedMode)) +
        '</span>' +
        ICONS.arrowRight +
        '</button>' +
        '</div>' +
        '</div>' +
        '</section>' +
        '<section aria-labelledby="all-leaderboards-heading" class="leaderboards-section">' +
        '<div class="leaderboards-top-row">' +
        '<div class="section-intro">' +
        '<p class="eyebrow-text">' +
        escapeHtml(t.quiz.leaderboardsEyebrow) +
        '</p>' +
        '<h2 id="all-leaderboards-heading" class="leaderboards-heading">' +
        escapeHtml(t.quiz.leaderboardsHeading) +
        '</h2>' +
        '<p class="leaderboards-sub">' +
        escapeHtml(t.quiz.leaderboardsSubtitle) +
        '</p>' +
        '</div>' +
        adminNoticeHtml +
        '</div>' +
        '<div data-testid="all-leaderboards-grid" class="leaderboards-grid" data-reveal>' +
        '<div data-testid="leaderboard-slot-20" class="leaderboard-slot">' +
        renderLeaderboardCardHtml({
          mode: 20,
          entries: state.boards[20],
          compact: true,
        }) +
        '</div>' +
        '<div data-testid="leaderboard-slot-15" class="leaderboard-slot">' +
        renderLeaderboardCardHtml({
          mode: 15,
          entries: state.boards[15],
          compact: true,
        }) +
        '</div>' +
        '<div data-testid="leaderboard-slot-10" class="leaderboard-slot-10">' +
        renderLeaderboardCardHtml({
          mode: 10,
          entries: state.boards[10],
          compact: true,
        }) +
        '</div>' +
        '</div>' +
        '</section>' +
        '</div>' +
        '</div>'
      );
    }

    var questions = getActiveQuizQuestions();

    if (phase === 'playing') {
      var currentQ = questions[qState.currentIndex];
      if (!currentQ) return '';
      var selectedOptionId = qState.answers[currentQ.id];
      var colsClass =
        questions.length === 10
          ? 'cols-10'
          : questions.length === 15
          ? 'cols-15'
          : 'cols-20';

      var progressSegsHtml = questions
        .map(function (q, idx) {
          var isAnswered = qState.answers[q.id] !== undefined;
          var isCurrent = idx === qState.currentIndex;
          var segClass = isAnswered
            ? 'is-answered'
            : isCurrent
            ? 'is-current'
            : '';
          return '<div class="quiz-progress-seg ' + segClass + '"></div>';
        })
        .join('');

      var optionsHtml = '';
      if (currentQ.type === 'true-false') {
        var tfBtns = currentQ.options
          .map(function (opt, optIdx) {
            var isSelected = selectedOptionId === opt.id;
            return (
              '<button type="button" data-action="select-quiz-option" data-option-id="' +
              escapeHtml(opt.id) +
              '" aria-pressed="' +
              (isSelected ? 'true' : 'false') +
              '" ' +
              (qState.isAdvancing ? 'disabled' : '') +
              ' class="quiz-tf-btn ' +
              (isSelected ? 'is-selected' : '') +
              '">' +
              '<span>' +
              escapeHtml(opt.label) +
              '</span>' +
              '<span class="sr-only">(' +
              (optIdx + 1) +
              ')</span>' +
              '</button>'
            );
          })
          .join('');
        optionsHtml = '<div class="quiz-tf-grid">' + tfBtns + '</div>';
      } else {
        var letters = ['A', 'B', 'C', 'D'];
        var mcBtns = currentQ.options
          .map(function (opt, optIdx) {
            var isSelected = selectedOptionId === opt.id;
            var letter = letters[optIdx] || String(optIdx + 1);
            return (
              '<button type="button" data-action="select-quiz-option" data-option-id="' +
              escapeHtml(opt.id) +
              '" aria-pressed="' +
              (isSelected ? 'true' : 'false') +
              '" ' +
              (qState.isAdvancing ? 'disabled' : '') +
              ' class="quiz-mc-btn ' +
              (isSelected ? 'is-selected' : '') +
              '">' +
              '<span class="quiz-mc-letter">' +
              escapeHtml(letter) +
              '</span>' +
              '<span class="quiz-mc-text">' +
              escapeHtml(opt.label) +
              '</span>' +
              '</button>'
            );
          })
          .join('');
        optionsHtml = '<div class="quiz-mc-list">' + mcBtns + '</div>';
      }

      return (
        '<div class="quiz-stack ' +
        getPageAnimClass() +
        '">' +
        headerHtml +
        '<section aria-label="' +
        escapeHtml(t.quiz.heading) +
        '" class="quiz-play-card">' +
        '<div class="quiz-play-topbar">' +
        '<div class="quiz-play-player">' +
        ICONS.userSm +
        '<span class="quiz-play-player-name">' +
        escapeHtml(activePlayerName) +
        '</span>' +
        '<span class="quiz-dot-sep" aria-hidden="true">·</span>' +
        '<span class="quiz-play-counter">' +
        escapeHtml(
          t.quiz.questionCounter(qState.currentIndex + 1, questions.length)
        ) +
        '</span>' +
        '</div>' +
        '<span class="quiz-play-timer">' +
        ICONS.clockSm +
        '<span id="quiz-elapsed-timer">' +
        escapeHtml(Quiz.formatDuration(qState.elapsedSeconds)) +
        '</span>' +
        '</span>' +
        '</div>' +
        '<div class="quiz-progress-bar ' +
        colsClass +
        '" role="progressbar" aria-valuenow="' +
        (qState.currentIndex + (selectedOptionId ? 1 : 0)) +
        '" aria-valuemin="0" aria-valuemax="' +
        questions.length +
        '" aria-label="' +
        escapeHtml(
          t.quiz.questionCounter(qState.currentIndex + 1, questions.length)
        ) +
        '">' +
        progressSegsHtml +
        '</div>' +
        '<div class="quiz-question-stage ' +
        (qState.animateQuestion ? 'is-entering' : '') +
        '">' +
        '<div class="quiz-question-meta">' +
        '<span class="card-meta-category">' +
        escapeHtml(currentQ.sourceLabel) +
        '</span>' +
        '<span aria-hidden="true">·</span>' +
        '<span>' +
        escapeHtml(
          currentQ.type === 'multiple-choice'
            ? t.quiz.typeMultipleChoice
            : t.quiz.typeTrueFalse
        ) +
        '</span>' +
        '</div>' +
        '<div class="quiz-question-box">' +
        '<h2 class="quiz-question-text">' +
        escapeHtml(currentQ.question) +
        '</h2>' +
        '</div>' +
        optionsHtml +
        '</div>' +
        '</section>' +
        '</div>'
      );
    }

    /* Fase Hasil Akhir Kuis & Pembahasan (Results) */
    var evaluation = Quiz.evaluateQuiz(
      questions,
      qState.answers,
      state.language
    );
    var wrongCount = evaluation.totalCount - evaluation.correctCount;

    var recordBannerHtml = '';
    if (qState.recordStatus) {
      var bannerText = '';
      if (qState.recordStatus === 'created') {
        bannerText = t.quiz.recordCreatedNote;
      } else if (qState.recordStatus === 'improved') {
        bannerText = t.quiz.recordImprovedNote(
          qState.previousBestForPlayer ? qState.previousBestForPlayer.score : 0,
          Quiz.formatDuration(
            qState.previousBestForPlayer
              ? qState.previousBestForPlayer.durationSeconds
              : 0
          )
        );
      } else if (qState.recordStatus === 'not-improved') {
        bannerText = t.quiz.recordNotImprovedNote(
          qState.previousBestForPlayer
            ? qState.previousBestForPlayer.score
            : evaluation.correctCount,
          evaluation.totalCount,
          Quiz.formatDuration(
            qState.previousBestForPlayer
              ? qState.previousBestForPlayer.durationSeconds
              : qState.elapsedSeconds
          )
        );
      }

      recordBannerHtml =
        '<div role="status" class="record-banner ' +
        (qState.recordStatus === 'not-improved' ? 'is-amber' : '') +
        '">' +
        ICONS.info +
        '<span>' +
        escapeHtml(bannerText) +
        '</span>' +
        '</div>';
    }

    var bestSubText = !topEntryForMode
      ? t.quiz.noRecordYet
      : qState.isNewRecord
      ? t.quiz.newBestBadge +
        ' (' +
        Quiz.formatDuration(topEntryForMode.durationSeconds) +
        ')'
      : topEntryForMode.playerName +
        ' · ' +
        Quiz.formatDuration(topEntryForMode.durationSeconds);

    var filteredReviews = evaluation.reviews;
    if (qState.reviewFilter === 'wrong') {
      filteredReviews = evaluation.reviews.filter(function (r) {
        return !r.isCorrect;
      });
    } else if (qState.reviewFilter === 'correct') {
      filteredReviews = evaluation.reviews.filter(function (r) {
        return r.isCorrect;
      });
    }

    var reviewsBodyHtml = '';
    if (filteredReviews.length === 0) {
      var emptyMsg =
        qState.reviewFilter === 'wrong'
          ? t.quiz.reviewEmptyWrong
          : t.quiz.reviewEmptyCorrect;
      reviewsBodyHtml =
        '<div class="review-empty">' + escapeHtml(emptyMsg) + '</div>';
    } else {
      var itemsHtml = filteredReviews
        .map(function (rev) {
          var origIdx =
            evaluation.reviews.findIndex(function (r) {
              return r.question.id === rev.question.id;
            }) + 1;

          var correctAnsRow = !rev.isCorrect
            ? '<p>' +
              escapeHtml(t.quiz.correctAnswerLabel) +
              ' <strong class="ans-key">' +
              escapeHtml(rev.correctOptionLabel) +
              '</strong></p>'
            : '';

          return (
            '<article class="review-item">' +
            '<div class="review-item-top">' +
            '<span class="review-item-meta">' +
            escapeHtml(
              t.quiz.questionPrefix +
                ' ' +
                origIdx +
                ' · ' +
                rev.question.sourceLabel
            ) +
            '</span>' +
            '<span class="review-status-badge ' +
            (rev.isCorrect ? 'is-correct' : 'is-wrong') +
            '">' +
            (rev.isCorrect ? ICONS.checkCircle : ICONS.xCircle) +
            escapeHtml(
              rev.isCorrect ? t.quiz.badgeCorrect : t.quiz.badgeWrong
            ) +
            '</span>' +
            '</div>' +
            '<h3 class="review-question">' +
            escapeHtml(rev.question.question) +
            '</h3>' +
            '<div class="review-answers">' +
            '<p>' +
            escapeHtml(t.quiz.yourAnswerLabel) +
            ' <strong class="' +
            (rev.isCorrect ? 'ans-correct' : 'ans-wrong') +
            '">' +
            escapeHtml(rev.userOptionLabel || '-') +
            '</strong></p>' +
            correctAnsRow +
            '</div>' +
            '<p class="review-explanation">' +
            escapeHtml(rev.question.explanation) +
            '</p>' +
            '</article>'
          );
        })
        .join('');

      reviewsBodyHtml = '<div class="review-list">' + itemsHtml + '</div>';
    }

    return (
      '<div class="quiz-stack ' +
      getPageAnimClass() +
      '">' +
      headerHtml +
      '<div class="quiz-results-stack">' +
      '<div class="quiz-results-top-grid">' +
      '<section aria-label="' +
      escapeHtml(t.quiz.resultEyebrow) +
      '" class="quiz-summary-card">' +
      '<p class="eyebrow-text-md">' +
      escapeHtml(
        t.quiz.resultEyebrow +
          ' · ' +
          t.quiz.modeOptionLabel(selectedMode) +
          ' · ' +
          activePlayerName
      ) +
      '</p>' +
      '<h2 class="quiz-summary-title">' +
      escapeHtml(evaluation.feedback.title) +
      '</h2>' +
      '<p class="quiz-summary-desc">' +
      escapeHtml(evaluation.feedback.summary) +
      '</p>' +
      recordBannerHtml +
      '<div class="quiz-metrics-grid">' +
      '<div class="quiz-metric-card is-accent">' +
      '<p class="quiz-metric-label">' +
      escapeHtml(t.quiz.finalScoreLabel) +
      '</p>' +
      '<p class="quiz-metric-value">' +
      evaluation.correctCount +
      ' / ' +
      evaluation.totalCount +
      '</p>' +
      '<p class="quiz-metric-sub">' +
      escapeHtml(
        t.quiz.correctLabel +
          ' ' +
          evaluation.correctCount +
          ' · ' +
          t.quiz.wrongLabel +
          ' ' +
          wrongCount
      ) +
      '</p>' +
      '</div>' +
      '<div class="quiz-metric-card">' +
      '<p class="quiz-metric-label">' +
      ICONS.trophySm +
      '<span>' +
      escapeHtml(t.quiz.bestScoreLabel) +
      '</span>' +
      '</p>' +
      '<p class="quiz-metric-value">' +
      (topEntryForMode ? topEntryForMode.score + ' / ' + selectedMode : '-') +
      '</p>' +
      '<p class="quiz-metric-sub truncate">' +
      escapeHtml(bestSubText) +
      '</p>' +
      '</div>' +
      '<div class="quiz-metric-card">' +
      '<p class="quiz-metric-label">' +
      ICONS.clockSm +
      '<span>' +
      escapeHtml(t.quiz.rankTimeLabel) +
      '</span>' +
      '</p>' +
      '<p class="quiz-metric-value">' +
      (qState.latestRank ? '#' + qState.latestRank : '-') +
      '</p>' +
      '<p class="quiz-metric-sub">' +
      escapeHtml(
        Quiz.formatDuration(qState.elapsedSeconds) +
          ' · ' +
          evaluation.percentage +
          '%'
      ) +
      '</p>' +
      '</div>' +
      '</div>' +
      '<div class="quiz-result-actions">' +
      '<button type="button" class="btn-primary" data-action="start-quiz-session">' +
      ICONS.rotateCcw +
      '<span>' +
      escapeHtml(t.quiz.playAgainBtn(selectedMode)) +
      '</span>' +
      '</button>' +
      '<button type="button" class="btn-outline" data-action="back-to-quiz-lobby">' +
      ICONS.arrowLeft +
      '<span>' +
      escapeHtml(t.quiz.backToLobbyBtn) +
      '</span>' +
      '</button>' +
      '</div>' +
      '</section>' +
      '<div class="quiz-result-lb-col">' +
      renderLeaderboardCardHtml({
        mode: selectedMode,
        entries: currentModeBoard,
        highlightEntryId: qState.latestEntryId,
        compact: false,
      }) +
      '</div>' +
      '</div>' +
      '<section aria-labelledby="pembahasan-heading" class="review-card">' +
      '<div class="review-header">' +
      '<div>' +
      '<p class="eyebrow-text-md">' +
      escapeHtml(t.quiz.reviewHeading) +
      '</p>' +
      '<h2 id="pembahasan-heading" class="review-heading">' +
      escapeHtml(t.quiz.reviewAllHeading(evaluation.totalCount)) +
      '</h2>' +
      '</div>' +
      '<div role="group" aria-label="' +
      escapeHtml(t.quiz.reviewHeading) +
      '" class="review-filter-group">' +
      '<button type="button" data-action="set-review-filter" data-filter="all" aria-pressed="' +
      (qState.reviewFilter === 'all' ? 'true' : 'false') +
      '" class="review-filter-btn ' +
      (qState.reviewFilter === 'all' ? 'is-active' : '') +
      '">' +
      escapeHtml(t.quiz.allLabel + ' (' + evaluation.totalCount + ')') +
      '</button>' +
      '<button type="button" data-action="set-review-filter" data-filter="wrong" aria-pressed="' +
      (qState.reviewFilter === 'wrong' ? 'true' : 'false') +
      '" class="review-filter-btn is-wrong ' +
      (qState.reviewFilter === 'wrong' ? 'is-active' : '') +
      '">' +
      escapeHtml(t.quiz.wrongLabel + ' (' + wrongCount + ')') +
      '</button>' +
      '<button type="button" data-action="set-review-filter" data-filter="correct" aria-pressed="' +
      (qState.reviewFilter === 'correct' ? 'true' : 'false') +
      '" class="review-filter-btn is-correct ' +
      (qState.reviewFilter === 'correct' ? 'is-active' : '') +
      '">' +
      escapeHtml(
        t.quiz.correctLabel + ' (' + evaluation.correctCount + ')'
      ) +
      '</button>' +
      '</div>' +
      '</div>' +
      reviewsBodyHtml +
      '</section>' +
      '</div>' +
      '</div>'
    );
  }

  /* --------------------------------------------------------------------------
     Logika Alur Kuis (Mulai, Jawab, Timer, Evaluasi & Simpan Papan Skor)
     -------------------------------------------------------------------------- */
  function stopQuizTimers() {
    if (quizTimerInterval !== null) {
      window.clearInterval(quizTimerInterval);
      quizTimerInterval = null;
    }
    if (quizAdvanceTimeout !== null) {
      window.clearTimeout(quizAdvanceTimeout);
      quizAdvanceTimeout = null;
    }
  }

  function startQuizSession(modeOverride) {
    stopQuizTimers();
    var activeMode = modeOverride || state.quiz.selectedMode;
    state.quiz.selectedMode = activeMode;

    var pool = getQuizPool();
    var recentIds = Quiz.loadRecentQuestionIds();
    var drawnQuestions = Quiz.selectRandomQuestions(
      pool,
      activeMode,
      Math.random,
      recentIds
    );
    var nextRecentIds = Quiz.buildUpdatedRecentIds(
      recentIds,
      drawnQuestions.map(function (q) {
        return q.id;
      }),
      pool.length,
      activeMode
    );
    Quiz.saveRecentQuestionIds(nextRecentIds);

    state.quiz.drawnOrder = drawnQuestions.map(function (q) {
      return {
        id: q.id,
        optionIds: (q.options || []).map(function (o) {
          return o.id;
        }),
      };
    });
    state.quiz.currentIndex = 0;
    state.quiz.answers = {};
    state.quiz.isAdvancing = false;
    state.quiz.isSubmittingScore = false;
    state.quiz.animateQuestion = true;
    state.quiz.elapsedSeconds = 0;
    state.quiz.isNewRecord = false;
    state.quiz.latestEntryId = null;
    state.quiz.latestRank = null;
    state.quiz.recordStatus = null;
    state.quiz.previousBestForPlayer = null;
    state.quiz.reviewFilter = 'all';
    state.quiz.confirmingResetMode = null;
    state.quiz.phase = 'playing';
    state.pageAnim = 'enter';

    renderCurrentPage(true);

    quizTimerInterval = window.setInterval(function () {
      if (state.quiz.phase !== 'playing') return;
      state.quiz.elapsedSeconds += 1;
      var timerEl = document.getElementById('quiz-elapsed-timer');
      if (timerEl) {
        timerEl.textContent = Quiz.formatDuration(state.quiz.elapsedSeconds);
      }
    }, 1000);
  }

  async function finalizeQuizSession() {
    var qState = state.quiz;
    /* Pengunci anti-spam per sesi agar pengiriman skor tidak terkirim ganda */
    if (qState.isSubmittingScore || qState.phase !== 'playing') return;
    qState.isSubmittingScore = true;

    stopQuizTimers();
    var activeMode = qState.selectedMode;
    var finalDuration = Math.max(1, qState.elapsedSeconds);
    var questions = getActiveQuizQuestions();
    var finalEval = Quiz.evaluateQuiz(
      questions,
      qState.answers,
      state.language
    );

    var priorTop =
      (state.boards[activeMode] && state.boards[activeMode][0]) || null;
    var beatsTop =
      priorTop === null ||
      Quiz.isBetterScore(
        { score: finalEval.correctCount, durationSeconds: finalDuration },
        { score: priorTop.score, durationSeconds: priorTop.durationSeconds }
      );

    Quiz.saveHighScore(finalEval.correctCount, activeMode);

    var playerName = state.user ? state.user.name : 'Peserta';
    var clientId = state.user ? state.user.clientId : undefined;

    var localRecorded = Quiz.recordLeaderboardEntry(
      {
        clientId: clientId,
        deviceId: clientId,
        playerName: playerName,
        score: finalEval.correctCount,
        totalQuestions: activeMode,
        percentage: finalEval.percentage,
        durationSeconds: finalDuration,
      },
      activeMode
    );

    state.boards[activeMode] = localRecorded.entries;
    qState.isNewRecord = beatsTop;
    qState.isAdvancing = false;
    qState.animateQuestion = false;
    qState.latestEntryId = localRecorded.entry.id;
    qState.latestRank = localRecorded.rank;
    qState.recordStatus = localRecorded.status;
    qState.previousBestForPlayer = localRecorded.previousEntry
      ? {
          score: localRecorded.previousEntry.score,
          durationSeconds: localRecorded.previousEntry.durationSeconds,
        }
      : null;
    qState.phase = 'results';
    state.pageAnim = 'enter';

    renderCurrentPage(true);

    /* Sinkronkan ke Firestore bila dikonfigurasi */
    try {
      if (Firebase && Firebase.isConfigured) {
        var cloudRes = await Firebase.saveScoreToCloud(
          activeMode,
          localRecorded.entry,
          Quiz.isBetterScore,
          Quiz.computeRankScore
        );
        if (cloudRes) {
          qState.recordStatus = cloudRes.status;
          if (
            cloudRes.previousBestScore !== null &&
            cloudRes.previousBestDuration !== null
          ) {
            qState.previousBestForPlayer = {
              score: cloudRes.previousBestScore,
              durationSeconds: cloudRes.previousBestDuration,
            };
          }
          renderCurrentPage(false);
        }
      }
    } finally {
      qState.isSubmittingScore = false;
    }
  }

  function handleSelectQuizOption(optionId) {
    var qState = state.quiz;
    if (
      qState.phase !== 'playing' ||
      qState.isAdvancing ||
      qState.isSubmittingScore
    ) {
      return;
    }
    var questions = getActiveQuizQuestions();
    var currentQ = questions[qState.currentIndex];
    if (!currentQ) return;

    qState.answers[currentQ.id] = optionId;
    qState.isAdvancing = true;
    qState.animateQuestion = false;
    renderCurrentPage(false);

    var isLast = qState.currentIndex + 1 >= questions.length;
    quizAdvanceTimeout = window.setTimeout(function () {
      quizAdvanceTimeout = null;
      if (isLast) {
        finalizeQuizSession();
      } else {
        qState.currentIndex += 1;
        qState.isAdvancing = false;
        qState.animateQuestion = true;
        renderCurrentPage(false);
      }
    }, 180);
  }

  async function handleConfirmResetLeaderboard(mode) {
    if (!state.adminAuth.isAdmin) return;
    Quiz.resetLeaderboard(mode);
    if (Firebase && Firebase.isConfigured) {
      await Firebase.resetCloudLeaderboard(mode);
    }
    state.boards[mode] = [];
    state.quiz.confirmingResetMode = null;
    if (mode === state.quiz.selectedMode) {
      state.quiz.isNewRecord = false;
      state.quiz.latestEntryId = null;
      state.quiz.latestRank = null;
      state.quiz.recordStatus = null;
      state.quiz.previousBestForPlayer = null;
    }
    renderCurrentPage(false);
  }

  /* --------------------------------------------------------------------------
     Render Halaman Utama & Navigasi
     -------------------------------------------------------------------------- */
  function renderAppVisibility() {
    document.documentElement.classList.remove('has-saved-user');
    var obScreen = document.getElementById('screen-onboarding');
    var appScreen = document.getElementById('screen-main-app');
    if (!state.user) {
      if (obScreen) obScreen.hidden = false;
      if (appScreen) appScreen.hidden = true;
    } else {
      if (obScreen) obScreen.hidden = true;
      if (appScreen) appScreen.hidden = false;
    }
  }

  /* --------------------------------------------------------------------------
     Scroll-Reveal Ringan (GPU transform/opacity) & Bilah Progres Baca
     -------------------------------------------------------------------------- */
  var revealObserver = null;
  var readingProgressRaf = null;

  function initScrollReveal() {
    if (revealObserver) {
      revealObserver.disconnect();
      revealObserver = null;
    }

    var targets = document.querySelectorAll('[data-reveal]');
    if (!targets.length) return;

    var prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      targets.forEach(function (el) {
        el.classList.add('is-revealed');
      });
      return;
    }

    var visibleQueue = 0;
    revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delayMs = Math.min(visibleQueue * 45, 220);
          visibleQueue += 1;
          el.style.setProperty('--reveal-delay', delayMs + 'ms');
          el.classList.add('is-revealed');
          revealObserver.unobserve(el);
        });
        window.setTimeout(function () {
          visibleQueue = 0;
        }, 120);
      },
      { threshold: 0.06, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach(function (el) {
      el.classList.remove('is-revealed');
      revealObserver.observe(el);
    });
  }

  function updateReadingProgressBar() {
    var bar = document.getElementById('reading-progress-bar');
    if (!bar) return;
    var isDetailView =
      state.user &&
      state.route.page === 'artikel' &&
      Boolean(state.route.articleId || state.route.termId);

    if (!isDetailView) {
      bar.classList.remove('is-visible');
      bar.style.transform = 'scaleX(0)';
      return;
    }

    var doc = document.documentElement;
    var scrollable = doc.scrollHeight - window.innerHeight;
    var ratio = scrollable > 20 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
    bar.classList.add('is-visible');
    bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
  }

  function scheduleReadingProgressUpdate() {
    if (readingProgressRaf !== null) return;
    readingProgressRaf = window.requestAnimationFrame(function () {
      readingProgressRaf = null;
      updateReadingProgressBar();
    });
  }

  function renderCurrentPage(scrollTop) {
    renderAppVisibility();
    applyShellTranslations();
    updateNavActiveIndicators();

    if (!state.user) {
      updateReadingProgressBar();
      return;
    }

    var container = document.getElementById('page-view-container');
    if (!container) return;

    var route = state.route;
    var articles = getArticles();
    var terms = getGlossary();

    if (route.page === 'beranda') {
      container.innerHTML = renderHomeView();
    } else if (route.page === 'artikel') {
      var activeArticle = findArticleById(articles, route.articleId);
      var activeTerm = !activeArticle
        ? findTermById(terms, route.termId)
        : null;
      if (activeArticle) {
        container.innerHTML = renderArticleDetailView(activeArticle);
      } else if (activeTerm) {
        container.innerHTML = renderGlossaryDetailView(activeTerm);
      } else {
        container.innerHTML = renderArticlesView();
      }
    } else if (route.page === 'etika') {
      container.innerHTML = renderEthicsView();
    } else if (route.page === 'kuis') {
      container.innerHTML = renderQuizView();
    }

    /* Reset flag animasi sekali-pakai agar re-render minor tidak memicu ulang transisi halaman */
    state.pageAnim = 'none';
    state.quiz.animateQuestion = false;

    if (scrollTop) {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }

    initScrollReveal();
    updateReadingProgressBar();
  }

  function navigateToRoute(nextRoute, opts) {
    var pushUrl = opts && opts.pushUrl !== undefined ? opts.pushUrl : true;
    var replaceUrl = opts && opts.replaceUrl ? true : false;
    var scrollTop = opts && opts.scrollTop !== undefined ? opts.scrollTop : true;

    if (state.route.page === 'kuis' && nextRoute.page !== 'kuis') {
      stopQuizTimers();
      state.quiz.phase = 'setup';
    }

    state.pageAnim = computePageTransition(state.route, nextRoute);
    state.route = nextRoute;
    if (pushUrl) {
      syncUrl(nextRoute, replaceUrl);
    }
    renderCurrentPage(scrollTop);
  }

  /* --------------------------------------------------------------------------
     Pengikatan Event Listeners (Event Delegation)
     -------------------------------------------------------------------------- */
  function bindEvents() {
    /* 1. Submit Form Onboarding Nama User */
    var obForm = document.getElementById('onboarding-form');
    var obInput = document.getElementById('onboarding-name-input');
    var obError = document.getElementById('onboarding-error');

    if (obInput) {
      obInput.addEventListener('input', function () {
        if (obError && !obError.hidden) {
          obError.hidden = true;
          obError.textContent = '';
          obInput.setAttribute('aria-invalid', 'false');
        }
      });
    }

    if (obForm) {
      obForm.addEventListener('submit', function (event) {
        event.preventDefault();
        var t = getT();
        var raw = obInput ? obInput.value : '';
        var cleaned = Quiz.normalizePlayerName(raw);
        if (!cleaned) {
          if (obError) {
            obError.textContent = t.onboarding.errorEmpty;
            obError.hidden = false;
          }
          if (obInput) obInput.setAttribute('aria-invalid', 'true');
          return;
        }
        if (cleaned.length < 2) {
          if (obError) {
            obError.textContent = t.onboarding.errorTooShort;
            obError.hidden = false;
          }
          if (obInput) obInput.setAttribute('aria-invalid', 'true');
          return;
        }

        var profile = Quiz.registerDeviceUser(cleaned);
        if (!profile) return;

        /* Sinkronkan nama baru pada seluruh skor milik clientId ini */
        Quiz.renameLeaderboardEntriesByClientId(profile.clientId, profile.name);
        if (Firebase && Firebase.isConfigured) {
          Firebase.renameAcrossCloud(profile.clientId, profile.name);
        }
        state.boards = Quiz.loadLocalLeaderboards();
        state.user = profile;
        state.pageAnim = 'enter';

        if (obInput) obInput.value = '';
        if (obError) obError.hidden = true;
        renderCurrentPage(true);
      });
    }

    /* 2. Toggle Tema Gelap / Terang */
    var handleToggleTheme = function () {
      state.theme = state.theme === 'dark' ? 'light' : 'dark';
      Quiz.saveTheme(state.theme);
      applyThemeToDocument();
    };

    var obThemeBtn = document.getElementById('onboarding-theme-btn');
    if (obThemeBtn) obThemeBtn.addEventListener('click', handleToggleTheme);

    var popThemeSwitch = document.getElementById('popover-theme-switch');
    if (popThemeSwitch) {
      popThemeSwitch.addEventListener('click', handleToggleTheme);
    }

    /* 3. Tombol Bahasa (ID / EN) & 5 Palet Warna Minimalis */
    document.addEventListener('click', function (event) {
      var paletteBtn = event.target.closest('[data-palette-btn]');
      if (paletteBtn) {
        var nextPalette = paletteBtn.getAttribute('data-palette-btn');
        if (PALETTE_THEME_COLORS[nextPalette]) {
          state.palette = nextPalette;
          if (typeof Quiz.savePalette === 'function') {
            Quiz.savePalette(nextPalette);
          }
          applyPaletteToDocument();
        }
        return;
      }

      var langBtn = event.target.closest('[data-lang-btn]');
      if (langBtn) {
        var nextLang = langBtn.getAttribute('data-lang-btn');
        if (nextLang === 'id' || nextLang === 'en') {
          state.language = nextLang;
          Quiz.saveLanguage(nextLang);
          renderCurrentPage(false);
        }
      }
    });

    window.addEventListener('scroll', scheduleReadingProgressUpdate, {
      passive: true,
    });
    window.addEventListener('resize', scheduleReadingProgressUpdate, {
      passive: true,
    });

    /* 4. Menu Popover Pojok Kanan Atas */
    var menuToggleBtn = document.getElementById('menu-toggle-btn');
    var menuContainer = document.getElementById('menu-container');
    if (menuToggleBtn) {
      menuToggleBtn.addEventListener('click', function () {
        setMenuOpen(!state.menuOpen);
      });
    }

    document.addEventListener('mousedown', function (event) {
      if (!state.menuOpen) return;
      if (menuContainer && !menuContainer.contains(event.target)) {
        setMenuOpen(false);
      }
    });

    window.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        if (state.adminModalOpen) {
          setAdminModalOpen(false, true);
          return;
        }
        if (state.iosModalOpen) {
          setIosModalOpen(false);
          return;
        }
        if (state.menuOpen) {
          setMenuOpen(false);
        }
      }
    });

    /* 5. Ganti Nama / Keluar User */
    var userLogoutBtn = document.getElementById('user-logout-btn');
    if (userLogoutBtn) {
      userLogoutBtn.addEventListener('click', function () {
        setMenuOpen(false);
        stopQuizTimers();
        Quiz.logoutDeviceUser();
        state.user = null;
        renderCurrentPage(true);
        var input = document.getElementById('onboarding-name-input');
        if (input) input.focus();
      });
    }

    /* 6. Akses Admin via Modal #admin & Logout Admin */
    var adminLoginBtn = document.getElementById('admin-login-btn');
    if (adminLoginBtn) {
      adminLoginBtn.addEventListener('click', async function () {
        if (Firebase) {
          Firebase.clearAuthError();
          var ok = await Firebase.loginAdmin();
          if (ok && state.adminModalOpen) {
            setAdminModalOpen(false, true);
          }
        }
      });
    }

    var handleAdminLogout = function () {
      if (Firebase) {
        Firebase.logoutAdmin();
      }
      if (state.adminModalOpen) {
        setAdminModalOpen(false, true);
      }
    };

    var adminLogoutBtn = document.getElementById('admin-logout-btn');
    if (adminLogoutBtn) {
      adminLogoutBtn.addEventListener('click', handleAdminLogout);
    }

    var adminModalLogoutBtn = document.getElementById('admin-modal-logout-btn');
    if (adminModalLogoutBtn) {
      adminModalLogoutBtn.addEventListener('click', handleAdminLogout);
    }

    var adminModalBackdrop = document.getElementById('admin-login-modal');
    var adminModalCloseBtn = document.getElementById('admin-modal-close-btn');
    var adminModalXBtn = document.getElementById('admin-modal-x-btn');
    if (adminModalCloseBtn) {
      adminModalCloseBtn.addEventListener('click', function () {
        setAdminModalOpen(false, true);
      });
    }
    if (adminModalXBtn) {
      adminModalXBtn.addEventListener('click', function () {
        setAdminModalOpen(false, true);
      });
    }
    if (adminModalBackdrop) {
      adminModalBackdrop.addEventListener('click', function (event) {
        if (event.target === adminModalBackdrop) {
          setAdminModalOpen(false, true);
        }
      });
    }

    window.addEventListener('hashchange', checkAdminHash);

    /* 7. Navigasi Brand & Menu Utama (Desktop & Mobile) */
    var brandHomeBtn = document.getElementById('brand-home-btn');
    if (brandHomeBtn) {
      brandHomeBtn.addEventListener('click', function () {
        setMenuOpen(false);
        navigateToRoute({
          page: 'beranda',
          articleId: null,
          termId: null,
          articlesTab: 'artikel',
        });
      });
    }

    document.addEventListener('click', function (event) {
      var navBtn = event.target.closest('[data-nav]');
      if (navBtn) {
        var targetPage = navBtn.getAttribute('data-nav');
        if (targetPage) {
          setMenuOpen(false);
          navigateToRoute({
            page: targetPage,
            articleId: null,
            termId: null,
            articlesTab: 'artikel',
          });
        }
        return;
      }

      var actionEl = event.target.closest('[data-action]');
      if (!actionEl) return;
      var action = actionEl.getAttribute('data-action');

      if (action === 'pillar') {
        var pillarId = actionEl.getAttribute('data-pillar');
        if (pillarId === 'istilah') {
          navigateToRoute({
            page: 'artikel',
            articleId: null,
            termId: null,
            articlesTab: 'istilah',
          });
        } else if (pillarId === 'kuis') {
          state.quiz.phase = 'setup';
          navigateToRoute({
            page: 'kuis',
            articleId: null,
            termId: null,
            articlesTab: 'artikel',
          });
        } else if (pillarId === 'artikel' || pillarId === 'etika') {
          navigateToRoute({
            page: pillarId,
            articleId: null,
            termId: null,
            articlesTab: 'artikel',
          });
        }
      } else if (action === 'switch-articles-tab') {
        var nextTab =
          actionEl.getAttribute('data-tab') === 'istilah'
            ? 'istilah'
            : 'artikel';
        if (state.route.articlesTab !== nextTab) {
          switchArticlesTabInDom(nextTab);
        }
      } else if (action === 'open-article') {
        var articleId = actionEl.getAttribute('data-article-id');
        if (articleId) {
          navigateToRoute({
            page: 'artikel',
            articleId: articleId,
            termId: null,
            articlesTab: 'artikel',
          });
        }
      } else if (action === 'open-term') {
        var termId = actionEl.getAttribute('data-term-id');
        if (termId) {
          navigateToRoute({
            page: 'artikel',
            articleId: null,
            termId: termId,
            articlesTab: 'istilah',
          });
        }
      } else if (action === 'back-to-articles') {
        navigateToRoute({
          page: 'artikel',
          articleId: null,
          termId: null,
          articlesTab: 'artikel',
        });
      } else if (action === 'back-to-glossary') {
        navigateToRoute({
          page: 'artikel',
          articleId: null,
          termId: null,
          articlesTab: 'istilah',
        });
      } else if (action === 'reset-glossary-search') {
        state.glossarySearchQuery = '';
        renderCurrentPage(false);
        var searchInput = document.getElementById('cari-istilah');
        if (searchInput) searchInput.focus();
      } else if (action === 'select-sila') {
        var silaIdx = Number(actionEl.getAttribute('data-sila-idx'));
        if (Number.isInteger(silaIdx) && silaIdx >= 0 && silaIdx <= 4) {
          updateActiveSilaInDom(silaIdx);
        }
      } else if (action === 'select-quiz-mode') {
        var modeNum = Number(actionEl.getAttribute('data-mode'));
        if (modeNum === 10 || modeNum === 15 || modeNum === 20) {
          state.quiz.selectedMode = modeNum;
          renderCurrentPage(false);
        }
      } else if (action === 'start-quiz-session') {
        startQuizSession();
      } else if (action === 'select-quiz-option') {
        var optId = actionEl.getAttribute('data-option-id');
        if (optId) handleSelectQuizOption(optId);
      } else if (action === 'back-to-quiz-lobby') {
        stopQuizTimers();
        state.quiz.phase = 'setup';
        state.pageAnim = 'backward';
        renderCurrentPage(true);
      } else if (action === 'set-review-filter') {
        var filter = actionEl.getAttribute('data-filter');
        if (filter === 'all' || filter === 'wrong' || filter === 'correct') {
          state.quiz.reviewFilter = filter;
          renderCurrentPage(false);
        }
      } else if (action === 'lb-reset-trigger') {
        var triggerMode = Number(actionEl.getAttribute('data-mode'));
        state.quiz.confirmingResetMode = triggerMode;
        renderCurrentPage(false);
      } else if (action === 'lb-reset-cancel') {
        state.quiz.confirmingResetMode = null;
        renderCurrentPage(false);
      } else if (action === 'lb-reset-confirm') {
        var confirmMode = Number(actionEl.getAttribute('data-mode'));
        handleConfirmResetLeaderboard(confirmMode);
      }
    });

    /* 8. Pencarian Real-Time Kamus Istilah */
    document.addEventListener('input', function (event) {
      if (event.target && event.target.id === 'cari-istilah') {
        state.glossarySearchQuery = event.target.value || '';
        var t = getT();
        var allTerms = getGlossary();
        var filtered = Quiz.filterGlossaryTerms(
          allTerms,
          state.glossarySearchQuery
        );
        var countBadge = document.getElementById('glossary-count-badge');
        if (countBadge) {
          countBadge.textContent = t.articles.termCount(
            filtered.length,
            allTerms.length
          );
        }
        var region = document.getElementById('glossary-results-region');
        if (region) {
          region.innerHTML = renderGlossaryCardsSectionHtml(true);
          initScrollReveal();
        }
        var wrap = document.getElementById('glossary-search-wrap');
        var existingClear = document.getElementById('glossary-clear-btn');
        if (state.glossarySearchQuery.length > 0 && !existingClear && wrap) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.id = 'glossary-clear-btn';
          btn.className = 'search-clear-btn';
          btn.setAttribute('data-action', 'reset-glossary-search');
          btn.setAttribute('aria-label', t.articles.resetSearch);
          btn.innerHTML = ICONS.x;
          wrap.appendChild(btn);
        } else if (state.glossarySearchQuery.length === 0 && existingClear) {
          existingClear.remove();
        }
      }
    });

    /* 9. Pintasan Keyboard 1-4 Saat Mengerjakan Kuis */
    window.addEventListener('keydown', function (event) {
      if (
        state.route.page !== 'kuis' ||
        state.quiz.phase !== 'playing' ||
        state.quiz.isAdvancing ||
        state.quiz.isSubmittingScore ||
        state.adminModalOpen ||
        state.iosModalOpen
      ) {
        return;
      }
      if (
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      var keyNum = Number.parseInt(event.key, 10);
      var questions = getActiveQuizQuestions();
      var currentQ = questions[state.quiz.currentIndex];
      if (
        currentQ &&
        Number.isInteger(keyNum) &&
        keyNum >= 1 &&
        keyNum <= currentQ.options.length
      ) {
        event.preventDefault();
        handleSelectQuizOption(currentQ.options[keyNum - 1].id);
      }
    });

    /* 10. Navigasi Riwayat Browser (Back / Forward) */
    window.addEventListener('popstate', function () {
      var prevRoute = state.route;
      var nextRoute = readRouteFromUrl();
      state.pageAnim = computePageTransition(prevRoute, nextRoute);
      state.route = nextRoute;
      renderCurrentPage(true);
    });

    /* 11. Indikator Online / Offline */
    var updateOnlineBanner = function () {
      var banner = document.getElementById('offline-banner');
      if (!banner) return;
      if (navigator.onLine === false) {
        openAnimatedLayer(banner);
      } else {
        closeAnimatedLayer(banner, 180);
      }
    };
    window.addEventListener('online', updateOnlineBanner);
    window.addEventListener('offline', updateOnlineBanner);
    updateOnlineBanner();

    /* 12. Tombol Install PWA & Modal Panduan Install iOS */
    var pwaBtn = document.getElementById('pwa-install-btn');
    var iosModalBackdrop = document.getElementById('ios-install-modal');
    var iosModalCloseBtn = document.getElementById('ios-modal-close-btn');
    var iosModalGotItBtn = document.getElementById('ios-modal-gotit-btn');

    if (pwaBtn && isIosDevice() && !isStandaloneDisplayMode()) {
      pwaBtn.hidden = false;
    }

    window.addEventListener('beforeinstallprompt', function (event) {
      event.preventDefault();
      deferredInstallPrompt = event;
      if (pwaBtn && !isStandaloneDisplayMode()) {
        pwaBtn.hidden = false;
      }
    });

    window.addEventListener('appinstalled', function () {
      deferredInstallPrompt = null;
      if (pwaBtn) pwaBtn.hidden = true;
      setIosModalOpen(false);
    });

    if (pwaBtn) {
      pwaBtn.addEventListener('click', async function () {
        if (deferredInstallPrompt) {
          deferredInstallPrompt.prompt();
          await deferredInstallPrompt.userChoice;
          deferredInstallPrompt = null;
          pwaBtn.hidden = true;
          return;
        }
        if (isIosDevice()) {
          setIosModalOpen(true);
        }
      });
    }

    if (iosModalCloseBtn) {
      iosModalCloseBtn.addEventListener('click', function () {
        setIosModalOpen(false);
      });
    }
    if (iosModalGotItBtn) {
      iosModalGotItBtn.addEventListener('click', function () {
        setIosModalOpen(false);
      });
    }
    if (iosModalBackdrop) {
      iosModalBackdrop.addEventListener('click', function (event) {
        if (event.target === iosModalBackdrop) {
          setIosModalOpen(false);
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     Inisialisasi Aplikasi Saat DOM Siap
     -------------------------------------------------------------------------- */
  function initApp() {
    Quiz = window.LitDigitalQuiz || Quiz;
    Firebase = window.LitDigitalFirebase || Firebase;
    if (!Quiz) return;

    state.theme = Quiz.loadTheme();
    state.palette =
      typeof Quiz.loadPalette === 'function'
        ? Quiz.loadPalette()
        : 'terracotta';
    state.language = Quiz.loadLanguage();
    state.user = Quiz.loadDeviceUser();

    /* Dukungan parameter ?autostart=1 untuk pengujian cepat melewati layar nama */
    var params = new URLSearchParams(window.location.search);
    if (!state.user && params.get('autostart') === '1') {
      state.user = Quiz.registerDeviceUser('Mahasiswa Peserta');
    }

    state.boards = Quiz.loadLocalLeaderboards();
    state.route = readRouteFromUrl();
    state.pageAnim = 'enter';

    /* Langganan status Admin & Papan Skor Cloud bila Firebase dikonfigurasi */
    if (Firebase) {
      Firebase.subscribeAuth(function (authSnapshot) {
        var wasAdmin = Boolean(state.adminAuth && state.adminAuth.isAdmin);
        state.adminAuth = authSnapshot;
        if (!wasAdmin && authSnapshot.isAdmin && state.adminModalOpen) {
          setAdminModalOpen(false, true);
        }
        renderAdminUi();
        if (state.route.page === 'kuis') {
          renderCurrentPage(false);
        }
      });

      if (Firebase.isConfigured) {
        Firebase.subscribeCloudLeaderboards({
          computeRankScore: Quiz.computeRankScore,
          onModeUpdate: function (mode, entries) {
            var sorted = Quiz.sortLeaderboard(entries).slice(0, 10);
            state.boards[mode] = sorted;
            state.syncMode = 'cloud';
            Quiz.saveLeaderboardCache(sorted, mode);
            if (state.route.page === 'kuis') {
              renderCurrentPage(false);
            }
          },
          onFallback: function () {
            state.syncMode = 'local';
            state.boards = Quiz.loadLocalLeaderboards();
            if (state.route.page === 'kuis') {
              renderCurrentPage(false);
            }
          },
        });
      }
    }

    window.addEventListener(
      Quiz.LOCAL_LEADERBOARDS_UPDATED_EVENT,
      function () {
        state.boards = Quiz.loadLocalLeaderboards();
        if (state.route.page === 'kuis') {
          renderCurrentPage(false);
        }
      }
    );

    var onboardingFrame = document.getElementById('onboarding-visual-frame');
    if (onboardingFrame) {
      var onboardingSvg = renderInlineIllustrationSvg(
        'assets/images/hero-literasi-light.svg',
        '',
        'hero-art-img'
      );
      if (onboardingSvg) {
        onboardingFrame.innerHTML = onboardingSvg;
      }
    }

    bindEvents();
    renderCurrentPage(false);
    checkAdminHash();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})();
