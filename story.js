/* DriveLog — حكاية عربية · scroll storytelling */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isCoarse = window.matchMedia('(pointer: coarse)').matches;
  var saveData = !!(navigator.connection && navigator.connection.saveData);
  var weakDevice = (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
  /* lite mode: weak phones, reduced motion or data-saver — same story, cheaper rendering */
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
      'final.note': 'مجاني · بيشتغل على أي موبايل · بياناتك على جهازك'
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
      'final.note': 'Free · Works on any phone · Your data stays on your device'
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
    window.__drawStars = drawStars;
  }

  /* ---------------- smooth scroll + scroll scenes ---------------- */
  var hasGsap = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';

  if (!hasGsap || reduced) {
    /* static fallback: everything visible */
    document.body.classList.add('no-motion');
    var od = document.getElementById('odoDigits');
    if (od) od.textContent = fmt(128450);
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  ScrollTrigger.config({ ignoreMobileResize: true });

  /* Lenis smoothing is a desktop luxury: on touch it adds a per-frame virtual
     scroll layer over native momentum, so mobile keeps native scrolling. */
  var lenis = null;
  if (!isCoarse && !lite && typeof window.Lenis !== 'undefined') {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(function (time) {
      lenis.raf(time * 1000);
      if (window.__drawStars) window.__drawStars(performance.now());
    });
    gsap.ticker.lagSmoothing(0);
  } else {
    gsap.ticker.add(function () {
      if (window.__drawStars) window.__drawStars(performance.now());
    });
  }

  /* progress bar */
  var bar = document.getElementById('progressBar');
  ScrollTrigger.create({
    start: 0, end: 'max',
    onUpdate: function (self) { bar.style.transform = 'scaleX(' + self.progress + ')'; }
  });

  /* persistent odometer: 0 → 128,450 km across the whole story */
  var odoDigits = document.getElementById('odoDigits');
  var odo = { v: 0 };
  var odoLast = 0, odoStr = '0';
  gsap.to(odo, {
    v: 128450, ease: 'none',
    scrollTrigger: { start: 0, end: 'max', scrub: isCoarse ? 0.35 : 0.6 },
    onUpdate: function () {
      /* textContent writes cost layout+paint every frame; throttle them */
      var now = performance.now();
      if (now - odoLast < 90 && odo.v < 128450) return;
      odoLast = now;
      var s = fmt(Math.round(odo.v));
      if (s !== odoStr) { odoStr = s; odoDigits.textContent = s; }
    }
  });

  /* touch phones get lighter scrub smoothing and shorter pin holds */
  var scrubV = isCoarse ? 0.4 : 0.8;
  var holdPct = isCoarse ? 40 : 55;

  /* Scene model:
     - enter: as the scene rises into view ('top bottom' → 'top top') its build
       plays scrubbed, so there is never an empty black gap between scenes.
     - pin: a short dwell at the top, then the scene scrolls away naturally,
       overlapping the next scene's entrance (no exit fade = no black beat).
     The hero has no enter (it is first); the finale dwells at the end. */
  function scene(id, enter, opts) {
    opts = opts || {};
    if (enter) {
      var inTl = gsap.timeline({
        scrollTrigger: { trigger: id, start: 'top bottom', end: 'top top', scrub: scrubV }
      });
      enter(inTl);
    }
    gsap.timeline({
      scrollTrigger: {
        trigger: id,
        start: 'top top',
        end: '+=' + (opts.hold || holdPct) + '%',
        pin: true,
        scrub: scrubV,
        anticipatePin: 1
      }
    });
  }

  function copyIn(id, tl, at) {
    tl.fromTo(id + ' .kicker, ' + id + ' .big, ' + id + ' .sub',
      { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.08, duration: 0.35, ease: 'power2.out' }, at);
  }

  /* 1 · hero: intro plays on load; the pin only handles the exit */
  gsap.fromTo('#heroCar', { x: -260, opacity: 0 }, { x: 0, opacity: 1, duration: 1.2, ease: 'power2.out', delay: 0.15 });
  gsap.fromTo('.beam', { opacity: 0, scaleX: 0.2 }, { opacity: 1, scaleX: 1, duration: 0.7, delay: 0.8 });
  gsap.fromTo('.copy-hero > *', { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.14, duration: 0.8, ease: 'power2.out', delay: 0.45 });
  gsap.fromTo('.scroll-cue', { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 1.5 });
  gsap.to('.wheel', { rotation: 720, transformOrigin: 'center', duration: 1.6, ease: 'power2.out', delay: 0.15 });

  scene('#s-hero', null, { hold: isCoarse ? 55 : 80, exit: false });
  gsap.to('#heroCar', {
    x: 34, ease: 'none',
    scrollTrigger: { trigger: '#s-hero', start: 'top top', end: 'bottom top', scrub: scrubV }
  });
  gsap.to('.copy-hero', {
    y: -46, opacity: 0.12, ease: 'none',
    scrollTrigger: { trigger: '#s-hero', start: 'top top', end: 'bottom top', scrub: scrubV }
  });
  gsap.to('.scroll-cue', {
    opacity: 0,
    scrollTrigger: { trigger: '#s-hero', start: 'top top', end: '+=20%', scrub: scrubV }
  });
  gsap.to('.wheel', {
    rotation: '+=1080', transformOrigin: 'center',
    scrollTrigger: { trigger: '#s-hero', start: 'top top', end: 'bottom top', scrub: 1 }
  });

  /* 2 · fuel: receipt prints, gauge fills — while the scene rises */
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

  scene('#s-fuel', function (tl) {
    tl.fromTo('.receipt-paper', { scaleY: 0, transformOrigin: 'top center' }, { scaleY: 1, duration: 0.5, ease: 'power1.inOut' }, 0.05)
      .to(liters, {
        v: 28.5, duration: 0.4, ease: 'power1.out',
        onUpdate: function () { rLiters.textContent = fmt(liters.v, 1) + (lang === 'ar' ? ' لتر' : ' L'); }
      }, 0.3)
      .to(total, {
        v: 1361, duration: 0.4, ease: 'power1.out',
        onUpdate: function () { rTotal.textContent = fmt(Math.round(total.v)) + (lang === 'ar' ? ' ج' : ' EGP'); }
      }, 0.3)
      .to(gaugeFill, { strokeDashoffset: arcLen * 0.22, duration: 0.45, ease: 'power2.inOut' }, 0.4)
      .to(needle, {
        t: 0.78, duration: 0.45, ease: 'power2.inOut',
        onUpdate: function () {
          var a = Math.PI * (1 - needle.t); // pi (E) -> 0 (F)
          gaugeNeedle.setAttribute('x2', (100 - 70 * Math.cos(a)).toFixed(1));
          gaugeNeedle.setAttribute('y2', (105 - 70 * Math.sin(a)).toFixed(1));
        }
      }, 0.4);
    copyIn('#s-fuel', tl, 0.55);
  });

  /* 3 · maintenance: stamps land one by one, gears turn */
  scene('#s-maint', function (tl) {
    tl.fromTo('#s-maint .stamp',
      { y: -140, opacity: 0, rotation: -14 },
      { y: 0, opacity: 1, rotation: 0, stagger: 0.12, duration: 0.45, ease: 'back.out(1.6)' }, 0.15);
    copyIn('#s-maint', tl, 0.6);
  });
  gsap.to('.gear-a', {
    rotation: 220, ease: 'none',
    scrollTrigger: { trigger: '#s-maint', start: 'top bottom', end: 'bottom top', scrub: 1.2 }
  });
  gsap.to('.gear-b', {
    rotation: -180, ease: 'none',
    scrollTrigger: { trigger: '#s-maint', start: 'top bottom', end: 'bottom top', scrub: 1.2 }
  });

  /* 4 · fault: warning pulses in */
  scene('#s-fault', function (tl) {
    tl.fromTo('#warnTriangle', { scale: 0.4, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: 'back.out(2)' }, 0.15)
      .to('#warnTriangle', { scale: 1.12, duration: 0.1, yoyo: true, repeat: 3, ease: 'power1.inOut' }, 0.55);
    copyIn('#s-fault', tl, 0.55);
  });

  /* 5 · report: bars grow, numbers count */
  var spend = { v: 0 }, km = { v: 0 }, eco = { v: 0 };
  var cSpend = document.getElementById('cSpend');
  var cKm = document.getElementById('cKm');
  var cEco = document.getElementById('cEco');
  scene('#s-report', function (tl) {
    tl.fromTo('#chartBars i', { scaleY: 0 }, { scaleY: 1, stagger: 0.07, duration: 0.4, ease: 'power2.out' }, 0.15)
      .to(spend, { v: 4820, duration: 0.4, onUpdate: function () { cSpend.textContent = fmt(Math.round(spend.v)); } }, 0.35)
      .to(km, { v: 1450, duration: 0.4, onUpdate: function () { cKm.textContent = fmt(Math.round(km.v)); } }, 0.4)
      .to(eco, { v: 12.4, duration: 0.4, onUpdate: function () { cEco.textContent = fmt(eco.v, 1); } }, 0.45);
    copyIn('#s-report', tl, 0.55);
  });

  /* 6 · passport: doc flips in, stamp slams */
  scene('#s-passport', function (tl) {
    tl.fromTo('#passportDoc', { y: 120, opacity: 0, rotate: -8 }, { y: 0, opacity: 1, rotate: 0, duration: 0.45, ease: 'power2.out' }, 0.1)
      .fromTo('#passportDoc .doc-front', { rotationY: -70 }, { rotationY: 0, duration: 0.4, ease: 'power2.out' }, 0.35)
      .fromTo('#passportDoc .d-stamp', { scale: 2.4, opacity: 0 }, { scale: 1, opacity: 0.9, duration: 0.18, ease: 'power3.in' }, 0.72);
    copyIn('#s-passport', tl, 0.5);
  });

  /* 7 · finale: tag swings, CTA rises */
  scene('#s-final', function (tl) {
    tl.fromTo('.tag', { rotation: -16, y: -90, opacity: 0 }, { rotation: 0, y: 0, opacity: 1, duration: 0.5, ease: 'elastic.out(1, .6)' }, 0.15)
      .fromTo('#tagPrice', { scale: 0 }, { scale: 1, duration: 0.3, ease: 'back.out(2.2)' }, 0.5);
    copyIn('#s-final', tl, 0.5);
    tl.fromTo('.cta', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.35, ease: 'power2.out' }, 0.7)
      .fromTo('.tiny', { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.8);
  }, { exit: false, hold: isCoarse ? 25 : 40 });

})();
