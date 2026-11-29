/* DriveLog — حكاية عربية · scroll storytelling */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isCoarse = window.matchMedia('(pointer: coarse)').matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var weakDevice = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  /* lite mode keeps EVERY visible animation; it only drops invisible-cost
     trimmings (star canvas, film grain, heavy shadows) */
  var lite = reduced || saveData || (isCoarse && weakDevice);
  if (isCoarse) document.body.classList.add('coarse');
  if (lite) document.body.classList.add('lite');

  /* ---------------- i18n ---------------- */
  var I18N = {
    ar: {
      'odo.label': 'عداد الرحلة', 'odo.unit': 'كم',
      'hero.over': 'DriveLog بيقدّم',
      'hero.title': 'حكاية عربية',
      'hero.sub': 'من أول يوم استلام… لحد يوم البيع، كل كيلومتر محسوب.',
      'hero.cue': 'انزل تحت',
      'fuel.kicker': 'التموين', 'fuel.title': 'كل تعبئة… محسوبة',
      'fuel.sub': 'اللترات والسعر والمسافة — بتتسجل في ثواني، من غير ورق ولا كلام.',
      'fuel.rhead': 'إيصال تموين', 'fuel.rfuel': 'بنزين ٩٢', 'fuel.rprice': 'سعر اللتر',
      'fuel.rtotal': 'الإجمالي', 'fuel.rodo': 'العداد',
      'maint.kicker': 'الصيانة', 'maint.title': 'صيانتها في ميعادها',
      'maint.sub': 'كل جزء ليه موعد، والتطبيق فاكر عنك — قبل ما اللمبة تنوّر.',
      'maint.s1': 'زيت موتور', 'maint.s2': 'فلتر هواء', 'maint.s3': 'تيل فرامل', 'maint.s4': 'كاوتش',
      'fault.kicker': 'الأعطال', 'fault.title': 'حتى الأعطال… مسجّلة',
      'fault.sub': 'لمبة موتور، صوت غريب، عطل فجأة — اتسجّل واتحلّ، وتاريخه محفوظ.',
      'report.kicker': 'التقرير الشهري', 'report.title': 'آخر الشهر… تعرف عربيتك',
      'report.sub': 'صرفت كام ومشيت قد إيه واستهلاكك عامل إزاي — في نظرة واحدة.',
      'report.spend': 'مصاريف الشهر (ج)', 'report.km': 'كيلومتر', 'report.eco': 'كم/لتر',
      'passport.kicker': 'جواز العربية', 'passport.title': 'صفحة واحدة… تحكي كل حاجة',
      'passport.sub': 'ملخص PDF لتاريخ عربيتك كله — حمّله أو شاركه في ثانية.',
      'passport.doctitle': 'جواز العربية', 'passport.stamp': 'موثّق',
      'final.kicker': 'يوم البيع', 'final.title': 'عربية ليها حكاية… تتباع بحقّها',
      'final.sub': 'سجل كامل للصيانة والمصاريف يعني ثقة أعلى — وسعر أحسن.',
      'final.cta': 'ابدأ حكاية عربيتك',
      'final.note': 'مجاني · بيشتغل على أي موبايل · بياناتك على جهازك',
      'rail.1': 'البداية', 'rail.2': 'التموين', 'rail.3': 'الصيانة', 'rail.4': 'الأعطال',
      'rail.5': 'التقرير', 'rail.6': 'الجواز', 'rail.7': 'البيع'
    },
    en: {
      'odo.label': 'TRIP ODO', 'odo.unit': 'km',
      'hero.over': 'DriveLog presents',
      'hero.title': 'A Car\u2019s Story',
      'hero.sub': 'From day one to resale day, every kilometer counts.',
      'hero.cue': 'Scroll',
      'fuel.kicker': 'Fueling', 'fuel.title': 'Every fill-up, counted',
      'fuel.sub': 'Liters, price and distance, logged in seconds. No paper, no guessing.',
      'fuel.rhead': 'FUEL RECEIPT', 'fuel.rfuel': '92 octane', 'fuel.rprice': 'Price / liter',
      'fuel.rtotal': 'Total', 'fuel.rodo': 'Odometer',
      'maint.kicker': 'Maintenance', 'maint.title': 'Serviced on time',
      'maint.sub': 'Every part has a due date, and the app remembers for you, before the warning light does.',
      'maint.s1': 'Engine oil', 'maint.s2': 'Air filter', 'maint.s3': 'Brake pads', 'maint.s4': 'Tires',
      'fault.kicker': 'Breakdowns', 'fault.title': 'Even breakdowns get logged',
      'fault.sub': 'A warning light, a strange noise, a sudden fault. Recorded, fixed, remembered.',
      'report.kicker': 'Monthly report', 'report.title': 'Know your car, every month',
      'report.sub': 'What you spent, how far you drove, your real consumption. One glance.',
      'report.spend': 'Spent this month (EGP)', 'report.km': 'Kilometers', 'report.eco': 'km / liter',
      'passport.kicker': 'Car passport', 'passport.title': 'One page tells it all',
      'passport.sub': 'A PDF summary of your car\u2019s whole history. Download or share in a second.',
      'passport.doctitle': 'Car Passport', 'passport.stamp': 'VERIFIED',
      'final.kicker': 'Resale day', 'final.title': 'A car with a story sells for its worth',
      'final.sub': 'A full maintenance and expense record means more trust, and a better price.',
      'final.cta': 'Start your car\u2019s story',
      'final.note': 'Free · Works on any phone · Your data stays on your device',
      'rail.1': 'Start', 'rail.2': 'Fueling', 'rail.3': 'Service', 'rail.4': 'Breakdowns',
      'rail.5': 'Report', 'rail.6': 'Passport', 'rail.7': 'Resale'
    }
  };

  var lang = 'ar';
  try { lang = localStorage.getItem('drivelog-story-lang') || 'ar'; } catch (e) {}

  var toggle = document.getElementById('langToggle');

  function fmt(n, dec) {
    return n.toLocaleString('en-US', { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 });
  }

  function applyLang(next) {
    lang = next;
    try { localStorage.setItem('drivelog-story-lang', lang); } catch (e) {}
    var dict = I18N[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.title = lang === 'ar' ? 'حكاية عربية — DriveLog' : 'A Car\u2019s Story — DriveLog';
    toggle.textContent = lang === 'ar' ? 'English' : 'العربية';
    if (window.__updateRail) window.__updateRail();
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key]) nodes[i].textContent = dict[key];
    }
  }

  toggle.addEventListener('click', function () {
    applyLang(lang === 'ar' ? 'en' : 'ar');
  });
  applyLang(lang);


  /* ---------------- loader: odometer boot, lifts as a curtain ---------------- */
  var LOAD_LINES = {
    ar: ['بنسخّن الموتور…', 'بنعدّ الكيلومترات…', 'أهو جاهز.'],
    en: ['Warming up the engine\u2026', 'Counting the kilometers\u2026', 'Ready to roll.']
  };
  (function bootLoader() {
    var el = document.getElementById('loader');
    if (!el) { window.__loaderDone = true; return; }
    if (reduced) { /* no theater for reduced motion */
      el.remove();
      window.__loaderDone = true;
      if (window.__heroIntro) window.__heroIntro();
      return;
    }
    document.body.classList.add('loading');
    var pctEl = document.getElementById('loadPct');
    var lineEl = document.getElementById('loadLine');
    var lines = LOAD_LINES[lang] || LOAD_LINES.ar;
    var loaded = document.readyState === 'complete';
    window.addEventListener('load', function () { loaded = true; });
    var t0 = performance.now(), DUR = 1150, CAP = 3200, done = false;
    function finish() {
      if (done) return;
      done = true;
      window.__loaderDone = true;
      document.body.classList.remove('loading');
      el.classList.add('done');
      if (window.__heroIntro) window.__heroIntro();
      setTimeout(function () { el.remove(); }, 900);
    }
    (function tick(now) {
      var t = Math.min(1, (now - t0) / DUR);
      var eased = t < .5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      var p = Math.round(eased * 100);
      pctEl.textContent = p;
      lineEl.textContent = p >= 85 ? lines[2] : p >= 40 ? lines[1] : lines[0];
      if ((t >= 1 && loaded) || now - t0 > CAP) { finish(); return; }
      requestAnimationFrame(tick);
    })(t0);
  })();

  /* ---------------- scene rail: numbered dot progress ---------------- */
  var RAIL_SCENES = ['s-hero', 's-fuel', 's-maint', 's-fault', 's-report', 's-passport', 's-final'];
  var railNum = document.getElementById('railNum');
  var railName = document.getElementById('railName');
  var railDots = document.getElementById('railDots');
  var railDotEls = railDots ? railDots.children : [];
  var railIdx = 0;
  var AR_DIGITS = '٠١٢٣٤٥٦٧٨٩';
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function toArDigits(s) { return s.replace(/\d/g, function (d) { return AR_DIGITS[+d]; }); }
  window.__updateRail = function () {
    if (!railNum) return;
    var n = pad2(railIdx + 1);
    railNum.textContent = lang === 'ar' ? toArDigits(n) : n;
    var label = (I18N[lang]['rail.' + (railIdx + 1)]) || '';
    railName.textContent = label;
    for (var i = 0; i < railDotEls.length; i++) railDotEls[i].className = i === railIdx ? 'on' : '';
  };
  if ('IntersectionObserver' in window) {
    var railIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          var i = RAIL_SCENES.indexOf(en.target.id);
          if (i >= 0 && i !== railIdx) { railIdx = i; window.__updateRail(); }
        }
      });
    }, { threshold: 0.45 });
    RAIL_SCENES.forEach(function (id) {
      var s = document.getElementById(id);
      if (s) railIO.observe(s);
    });
  }
  window.__updateRail();

  /* ---------------- fps meter (?fps=1) ---------------- */
  if (/[?&]fps=1/.test(location.search)) {
    var fpsEl = document.createElement('div');
    fpsEl.style.cssText = 'position:fixed;top:6px;inset-inline-start:6px;z-index:99;background:rgba(0,0,0,.78);color:#7fff9e;font:700 12px/1.5 monospace;padding:4px 8px;border-radius:6px;direction:ltr;pointer-events:none';
    document.body.appendChild(fpsEl);
    var fN = 0, fT = performance.now();
    var mode = (lite ? 'lite' : isCoarse ? 'touch' : 'desktop');
    var meta = (navigator.hardwareConcurrency || '?') + 'c dpr' + (window.devicePixelRatio || 1);
    (function loop(t) {
      fN++;
      if (t - fT >= 1000) {
        fpsEl.textContent = Math.round(fN * 1000 / (t - fT)) + ' fps · ' + mode + ' · ' + meta;
        fN = 0; fT = t;
      }
      requestAnimationFrame(loop);
    })(performance.now());
  }

  /* ---------------- stars canvas (hero) ---------------- */
  var canvas = document.getElementById('starsCanvas');
  var starCount = 0;
  if (canvas && !reduced && !lite) {
    var ctx = canvas.getContext('2d');
    var stars = [];
    function sizeStars() {
      var r = canvas.getBoundingClientRect();
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      starCount = Math.min(isCoarse ? 36 : 70, Math.floor(r.width / (isCoarse ? 10 : 6)));
      stars = [];
      for (var i = 0; i < starCount; i++) {
        stars.push({
          x: Math.random() * r.width,
          y: Math.random() * r.height * 0.7,
          s: Math.random() * 1.6 + 0.4,
          p: Math.random() * Math.PI * 2,
          v: Math.random() * 0.8 + 0.4
        });
      }
    }
    var starsVisible = true;
    function drawStars(t) {
      if (!starsVisible) return;
      var r = canvas.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      for (var i = 0; i < stars.length; i++) {
        var st = stars[i];
        var tw = 0.45 + 0.55 * Math.sin(st.p + t * 0.001 * st.v);
        ctx.globalAlpha = tw * 0.9;
        ctx.fillStyle = '#f5ead9';
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.s, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    sizeStars();
    window.addEventListener('resize', sizeStars);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        starsVisible = entries[0].isIntersecting;
      }).observe(canvas);
    }
    (function starLoop(t) {
      drawStars(t || 0);
      requestAnimationFrame(starLoop);
    })(0);
  }

  var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  /* ---------------- odometer + progress: one tiny passive scroll handler ---------------- */
  var odoDigits = document.getElementById('odoDigits');
  var bar = document.getElementById('progressBar');
  var ODO_MAX = 128450;
  var odoTarget = 0, odoVal = 0, odoStr = '0', odoLast = 0, odoRaf = 0;
  var odoMark = 0, odoPill = document.getElementById('odometer');

  function odoTick(now) {
    odoRaf = 0;
    var diff = odoTarget - odoVal;
    if (Math.abs(diff) > 0.5) {
      odoVal += diff * 0.2;
      var mark = Math.floor(odoVal / 10000);
      if (mark !== odoMark) { /* milestone pop every 10k km */
        odoMark = mark;
        odoPill.classList.add('pop');
        setTimeout(function () { odoPill.classList.remove('pop'); }, 260);
      }
      if (now - odoLast >= 90 || Math.abs(diff) < 5) {
        odoLast = now;
        var s = fmt(Math.round(odoVal));
        if (s !== odoStr) { odoStr = s; odoDigits.textContent = s; }
      }
      odoRaf = requestAnimationFrame(odoTick);
    } else {
      var end = fmt(Math.round(odoTarget));
      if (end !== odoStr) { odoStr = end; odoDigits.textContent = end; }
    }
  }

  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = 'scaleX(' + p + ')';
    odoTarget = p * ODO_MAX;
    if (!odoRaf) odoRaf = requestAnimationFrame(odoTick);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* ---------------- motion ---------------- */
  if (!hasGsap || reduced) {
    /* static fallback: everything visible */
    document.body.classList.add('no-motion');
    if (odoDigits) odoDigits.textContent = fmt(ODO_MAX);
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* Lenis smoothing is a desktop luxury; touch keeps native momentum */
  var lenis = null;
  if (!isCoarse && !lite && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) { lenis.raf(time * 1000); });
    gsap.ticker.lagSmoothing(0);
  }

  /* One-shot scene entrances: no pinning, no scrub-linked builds. Each scene
     plays its build ONCE (time-based, transform/opacity) when it enters view,
     and replays in reverse when you scroll back up past it. */
  function enterScene(id, build, start) {
    var tl = gsap.timeline({ paused: true, defaults: { ease: 'power2.out' } });
    build(tl);
    /* the curtain wipes up first; the build follows a beat behind it */
    var curtain = document.querySelector(id + ' .curtain');
    if (curtain) {
      tl.delay(0.24);
      ScrollTrigger.create({
        trigger: id,
        start: start || 'top 80%',
        once: true,
        onEnter: function () {
          gsap.to(curtain, { yPercent: -101, duration: 0.85, ease: 'power3.inOut' });
        }
      });
    }
    ScrollTrigger.create({
      trigger: id,
      start: start || 'top 80%',
      toggleActions: 'play none none reverse',
      animation: tl
    });
  }

  function copyIn(id, tl, at) {
    tl.fromTo(id + ' .kicker', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45 }, at)
      .fromTo(id + ' .big', { yPercent: 118 }, { yPercent: 0, duration: 0.85, ease: 'power4.out' }, at + 0.08)
      .fromTo(id + ' .sub', { y: 38, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, at + 0.22);
  }

  /* scroll-connected depth: stage layers drift against the copy as scenes pass.
     Transform-only scrub on one composited layer per scene; skipped in lite. */
  if (!lite) {
    ['#s-fuel', '#s-maint', '#s-fault', '#s-report', '#s-passport', '#s-final'].forEach(function (sel) {
      gsap.fromTo(sel + ' .stage', { y: 34 }, {
        y: -34, ease: 'none',
        scrollTrigger: { trigger: sel, start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
    /* ghost numerals drift slower than the stage: cinema backdrop */
    gsap.utils.toArray('.ghost').forEach(function (g) {
      gsap.fromTo(g, { y: 70 }, {
        y: -70, ease: 'none',
        scrollTrigger: { trigger: g.closest('section'), start: 'top bottom', end: 'bottom top', scrub: true }
      });
    });
    /* hero orbit layers at three depths (icons drift on their own CSS loops) */
    gsap.to('.orbit-far', {
      y: -34, ease: 'none',
      scrollTrigger: { trigger: '#s-hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.orbit-mid', {
      y: -64, ease: 'none',
      scrollTrigger: { trigger: '#s-hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.orbit-near', {
      y: -110, ease: 'none',
      scrollTrigger: { trigger: '#s-hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    /* report collage minis float at their own rates */
    gsap.to('.mc1', {
      y: -56, ease: 'none',
      scrollTrigger: { trigger: '#s-report', start: 'top bottom', end: 'bottom top', scrub: true }
    });
    gsap.to('.mc2', {
      y: -88, ease: 'none',
      scrollTrigger: { trigger: '#s-report', start: 'top bottom', end: 'bottom top', scrub: true }
    });
    /* hero depth: stars and horizon drift slower than the scroll */
    gsap.to('.stars', {
      yPercent: 18, ease: 'none',
      scrollTrigger: { trigger: '#s-hero', start: 'top top', end: 'bottom top', scrub: true }
    });
    gsap.to('.horizon', {
      yPercent: 30, ease: 'none',
      scrollTrigger: { trigger: '#s-hero', start: 'top top', end: 'bottom top', scrub: true }
    });
  }

  /* 1 · hero: intro plays when the loader lifts — mask-rise title, staggered support copy */
  function heroIntro() {
    gsap.fromTo('#heroCar', { x: -260, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: 'power2.out', delay: 0.15 });
    gsap.fromTo('.beam', { opacity: 0, scaleX: 0.2 }, { opacity: 1, scaleX: 1, duration: 0.7, delay: 0.8 });
    gsap.fromTo('.over', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.4 });
    gsap.fromTo('.mega', { yPercent: 118 }, { yPercent: 0, duration: 1.05, ease: 'power4.out', delay: 0.5 });
    gsap.fromTo('.copy-hero .sub', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.8 });
    gsap.fromTo('.scroll-cue', { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 1.5, clearProps: 'opacity' });
    gsap.to('.wheel-a', { rotation: 720, svgOrigin: '100 107', duration: 1.6, ease: 'power2.out', delay: 0.15 });
    gsap.to('.wheel-b', { rotation: 720, svgOrigin: '248 107', duration: 1.6, ease: 'power2.out', delay: 0.15 });
  }
  window.__heroIntro = heroIntro;
  if (window.__loaderDone) heroIntro();
  /* single cheap scrub accent: the car drives a touch further as it leaves.
     The hero copy fades via a one-shot CSS transition instead of a scrub, so
     the big gradient-clipped title is not repainted on every scroll frame. */
  gsap.to('#heroCar', {
    x: 34, ease: 'none',
    scrollTrigger: { trigger: '#s-hero', start: 'top top', end: 'bottom top', scrub: true }
  });
  ScrollTrigger.create({
    trigger: '#s-hero', start: 'top -=60',
    onEnter: function () { document.body.classList.add('hero-gone'); },
    onLeaveBack: function () { document.body.classList.remove('hero-gone'); }
  });

  /* 2 · fuel: receipt prints, gauge fills */
  var liters = { v: 0 }, total = { v: 0 };
  var rLiters = document.getElementById('rLiters');
  var rTotal = document.getElementById('rTotal');
  var gaugeFill = document.getElementById('gaugeFill');
  var gaugeNeedle = document.getElementById('gaugeNeedle');
  var needle = { t: 0 };
  var arcLen = gaugeFill.getTotalLength();
  gaugeFill.style.strokeDasharray = arcLen;
  gaugeFill.style.strokeDashoffset = arcLen;
  gaugeNeedle.setAttribute('x2', '30');
  gaugeNeedle.setAttribute('y2', '105');

  enterScene('#s-fuel', function (tl) {
    tl.fromTo('.receipt-paper', { scaleY: 0, transformOrigin: 'top center' }, { scaleY: 1, duration: 0.7, ease: 'power1.inOut' }, 0)
      .to('.receipt-paper', { rotation: 1.3, duration: 0.13, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 0.72) // fresh-print wobble
      .to(liters, {
        v: 28.5, duration: 0.6, ease: 'power1.out',
        onUpdate: function () { rLiters.textContent = fmt(liters.v, 1) + (lang === 'ar' ? ' لتر' : ' L'); }
      }, 0.35)
      .to(total, {
        v: 1361, duration: 0.6, ease: 'power1.out',
        onUpdate: function () { rTotal.textContent = fmt(Math.round(total.v)) + (lang === 'ar' ? ' ج' : ' EGP'); }
      }, 0.35)
      .to(gaugeFill, { strokeDashoffset: arcLen * 0.22, duration: 0.7, ease: 'power2.inOut' }, 0.4)
      .to(needle, {
        t: 0.84, duration: 0.5, ease: 'power2.in',
        onUpdate: function () {
          var a = Math.PI * (1 - needle.t); // pi (E) -> 0 (F)
          gaugeNeedle.setAttribute('x2', (100 - 70 * Math.cos(a)).toFixed(1));
          gaugeNeedle.setAttribute('y2', (105 - 70 * Math.sin(a)).toFixed(1));
        }
      }, 0.4)
      .to(needle, {
        t: 0.78, duration: 0.55, ease: 'elastic.out(1, 0.55)',
        onUpdate: function () {
          var a = Math.PI * (1 - needle.t);
          gaugeNeedle.setAttribute('x2', (100 - 70 * Math.cos(a)).toFixed(1));
          gaugeNeedle.setAttribute('y2', (105 - 70 * Math.sin(a)).toFixed(1));
        }
      }, 0.9); // overshoot then settle
    copyIn('#s-fuel', tl, 0.3);
  });

  /* 3 · maintenance: stamps land one by one (gears spin via pure CSS) */
  enterScene('#s-maint', function (tl) {
    tl.fromTo('#s-maint .stamp',
      { y: -140, opacity: 0, rotation: -14 },
      { y: 0, opacity: 1, rotation: 0, stagger: 0.16, duration: 0.5, ease: 'back.out(1.6)' }, 0)
      .to('#s-maint .stamp', { scale: 1.06, duration: 0.11, yoyo: true, repeat: 1, stagger: 0.16, ease: 'power1.inOut' }, 0.42); // impact thud
    copyIn('#s-maint', tl, 0.3);
  });

  /* 4 · fault: warning pulses in */
  enterScene('#s-fault', function (tl) {
    tl.fromTo('.fault-flash', { opacity: 0 }, { opacity: 1, duration: 0.22, yoyo: true, repeat: 1, ease: 'power1.inOut' }, 0.05)
      .fromTo('#warnTriangle', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(2)' }, 0)
      .to('#warnTriangle', { scale: 1.12, duration: 0.18, yoyo: true, repeat: 3, ease: 'power1.inOut' }, 0.5)
      .to('#warnTriangle', { x: 5, duration: 0.05, yoyo: true, repeat: 6, ease: 'none' }, 1.25) // glitch shudder
      .to('#warnTriangle', { x: 0, duration: 0.05, ease: 'none' }, 1.62);
    copyIn('#s-fault', tl, 0.25);
  });

  /* 5 · report: bars grow, numbers count */
  var spend = { v: 0 }, km = { v: 0 }, eco = { v: 0 };
  var cSpend = document.getElementById('cSpend');
  var cKm = document.getElementById('cKm');
  var cEco = document.getElementById('cEco');
  enterScene('#s-report', function (tl) {
    tl.fromTo('.bars-axis', { scaleX: 0 }, { scaleX: 1, duration: 0.6, ease: 'power2.out' }, 0.1)
      .fromTo('#chartBars i', { scaleY: 0 }, { scaleY: 1, stagger: 0.09, duration: 0.5, ease: 'back.out(1.3)' }, 0.15)
      .to(spend, { v: 4820, duration: 0.6, onUpdate: function () { cSpend.textContent = fmt(Math.round(spend.v)); } }, 0.3)
      .to(km, { v: 1450, duration: 0.6, onUpdate: function () { cKm.textContent = fmt(Math.round(km.v)); } }, 0.35)
      .to(eco, { v: 12.4, duration: 0.6, onUpdate: function () { cEco.textContent = fmt(eco.v, 1); } }, 0.4)
      .to('#cSpend', { scale: 1.14, duration: 0.12, yoyo: true, repeat: 1 }, 0.9)
      .to('#cKm', { scale: 1.14, duration: 0.12, yoyo: true, repeat: 1 }, 0.95)
      .to('#cEco', { scale: 1.14, duration: 0.12, yoyo: true, repeat: 1 }, 1.0);
    copyIn('#s-report', tl, 0.3);
  });

  /* 6 · passport: doc flips in, stamp slams */
  enterScene('#s-passport', function (tl) {
    tl.fromTo('#passportDoc', { y: 120, opacity: 0, rotate: -8 }, { y: 0, opacity: 1, rotate: 0, duration: 0.6 }, 0)
      .fromTo('#passportDoc .doc-front', { rotationY: -70 }, { rotationY: 0, duration: 0.55 }, 0.25)
      .fromTo('#passportDoc .d-stamp', { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 0.9, duration: 0.28, ease: 'power3.in' }, 0.7)
      .to('#passportDoc', { x: 3, duration: 0.06, yoyo: true, repeat: 4, ease: 'none' }, 0.98) // stamp impact shake
      .to('#passportDoc', { x: 0, duration: 0.05, ease: 'none' }, 1.3);
    copyIn('#s-passport', tl, 0.3);
  });

  /* 7 · finale: tag swings, CTA rises */
  enterScene('#s-final', function (tl) {
    /* pendulum drop: swings past rest, then settles in decaying arcs */
    tl.fromTo('.tag', { rotation: -18, y: -90, opacity: 0 }, { rotation: 7, y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }, 0)
      .to('.tag', { rotation: -3.5, duration: 0.28, ease: 'power1.inOut' }, 0.45)
      .to('.tag', { rotation: 1.4, duration: 0.24, ease: 'power1.inOut' }, 0.73)
      .to('.tag', { rotation: 0, duration: 0.2, ease: 'power1.inOut' }, 0.97)
      .fromTo('#tagPrice', { scale: 0 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }, 0.5);
    copyIn('#s-final', tl, 0.3);
    tl.fromTo('.cta', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.7)
      .fromTo('.tiny', { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.85);
  }, 'top 85%');

})();
