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
      'fuel.rpriceval': '47.75 ج', 'fuel.rodoval': '52,300 كم',
      'maint.kicker': 'الصيانة', 'maint.title': 'صيانتها في ميعادها',
      'maint.sub': 'كل جزء ليه موعد، والتطبيق فاكر عنك — قبل ما اللمبة تنوّر.',
      'maint.s1': 'زيت موتور', 'maint.s2': 'فلتر هواء', 'maint.s3': 'تيل فرامل', 'maint.s4': 'كاوتش',
      'maint.d1': '50,000 كم', 'maint.d2': '52,000 كم', 'maint.d3': '55,000 كم', 'maint.d4': '60,000 كم',
      'mc1.val': '47.75 ج', 'mc1.sub': 'سعر اللتر', 'mc2.sub': 'كم على العداد',
      'meta.desc': 'من أول يوم استلام… لحد يوم البيع، كل كيلومتر محسوب.',
      'fault.kicker': 'الأعطال', 'fault.title': 'حتى الأعطال… مسجّلة',
      'fault.sub': 'لمبة موتور، صوت غريب، عطل فجأة — اتسجّل واتحلّ، وتاريخه محفوظ.',
      'report.kicker': 'التقرير الشهري', 'report.title': 'آخر الشهر… تعرف عربيتك',
      'report.sub': 'صرفت كام ومشيت قد إيه واستهلاكك عامل إزاي — في نظرة واحدة.',
      'report.spend': 'مصاريف الشهر (ج)', 'report.km': 'كيلومتر', 'report.eco': 'كم/لتر',
      'passport.kicker': 'جواز العربية', 'passport.title': 'صفحة واحدة… تحكي كل حاجة',
      'passport.sub': 'ملخص PDF لتاريخ عربيتك كله — حمّله أو شاركه في ثانية.',
      'passport.doctitle': 'جواز العربية', 'passport.stamp': 'موثّق',
      'final.kicker': 'يوم البيع', 'final.title': 'عربية ليها حكاية… تتباع بحقّها',
      'final.sub': 'سجل موثّق بيساعد المشتري يشوف العربية اتصانت إزاي.',
      'tag.label': 'سجل صيانة',
      'final.cta': 'ابدأ حكاية عربيتك',
      'final.note': 'مجاني · بيشتغل على أي موبايل · بياناتك على جهازك',
      'foot.photo': 'الصورة', 'foot.license': 'رخصة'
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
      'fuel.rpriceval': '47.75 EGP', 'fuel.rodoval': '52,300 km',
      'maint.kicker': 'Maintenance', 'maint.title': 'Serviced on time',
      'maint.sub': 'Every part has a due date, and the app remembers for you, before the warning light does.',
      'maint.s1': 'Engine oil', 'maint.s2': 'Air filter', 'maint.s3': 'Brake pads', 'maint.s4': 'Tires',
      'maint.d1': '50,000 km', 'maint.d2': '52,000 km', 'maint.d3': '55,000 km', 'maint.d4': '60,000 km',
      'mc1.val': '47.75 EGP', 'mc1.sub': 'Price / liter', 'mc2.sub': 'km on the odometer',
      'meta.desc': 'From day one to resale day, every kilometer counts.',
      'fault.kicker': 'Breakdowns', 'fault.title': 'Even breakdowns get logged',
      'fault.sub': 'A warning light, a strange noise, a sudden fault. Recorded, fixed, remembered.',
      'report.kicker': 'Monthly report', 'report.title': 'Know your car, every month',
      'report.sub': 'What you spent, how far you drove, your real consumption. One glance.',
      'report.spend': 'Spent this month (EGP)', 'report.km': 'Kilometers', 'report.eco': 'km / liter',
      'passport.kicker': 'Car passport', 'passport.title': 'One page tells it all',
      'passport.sub': 'A PDF summary of your car\u2019s whole history. Download or share in a second.',
      'passport.doctitle': 'Car Passport', 'passport.stamp': 'VERIFIED',
      'final.kicker': 'Resale day', 'final.title': 'A car with a story sells for its worth',
      'final.sub': 'A documented history helps buyers see how the car was maintained.',
      'tag.label': 'Service history',
      'final.cta': 'Start your car\u2019s story',
      'final.note': 'Free · Works on any phone · Your data stays on your device',
      'foot.photo': 'Photo', 'foot.license': 'License'
    }
  };

  var LOAD_LINES = {
    ar: ['بنسخّن الموتور…', 'بنعدّ الكيلومترات…', 'أهو جاهز.'],
    en: ['Warming up the engine\u2026', 'Counting the kilometers\u2026', 'Ready to roll.']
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
    var md = document.querySelector('meta[name="description"]');
    var og = document.querySelector('meta[property="og:description"]');
    if (md) md.setAttribute('content', dict['meta.desc']);
    if (og) og.setAttribute('content', dict['meta.desc']);
    var ogt = document.querySelector('meta[property="og:title"]');
    if (ogt) ogt.setAttribute('content', document.title);
    var ll = document.getElementById('loadLine');
    if (ll) ll.textContent = (LOAD_LINES[lang] || LOAD_LINES.ar)[0];
    if (window.__renderCounters) window.__renderCounters();
    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key]) nodes[i].textContent = dict[key];
    }
  }

  toggle.addEventListener('click', function () {
    applyLang(lang === 'ar' ? 'en' : 'ar');
    setTimeout(measureJourney, 60); /* copy reflows the note's spot */
  });
  applyLang(lang);


  /* ---------------- loader: odometer boot, lifts as a curtain ---------------- */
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
    setTimeout(finish, 4200); /* absolute backstop: loader can never stick */
    window.addEventListener('error', finish);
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
  var jFill = document.getElementById('jFill');
  var jCar = document.getElementById('jCar');
  var jTarget = 0, jVal = 0;
  /* The odometer finishes its count as the finale opens, then the pill fades
     before the closing note reaches its strip, so the two never overlap. */
  var sFinalEl = document.getElementById('s-final');
  var odoRunEnd = 1, pillGone = false, pillTimer = 0, pillSettle = 0, pillPass = 0;
  /* every block of copy that could come to rest behind the pill strip */
  var TEXT_SEL = '.copy .over, .copy .kicker, .copy .big, .copy .sub, .copy .tiny, .copy .cta, .foot-credit';

  function setPill(hide) {
    if (hide === pillGone) return;
    pillGone = hide;
    odoPill.classList.toggle('gone', hide);
  }
  /* the pill is fixed over the page bottom: if any copy would sit behind it
     once the page stops, fade the pill out so no line is ever covered.
     Rects are read live — the copy entrance tweens still translate it after
     the scroll ends, so a cached position goes stale. */
  function evalPill() {
    if (!odoPill) return;
    var pr = odoPill.getBoundingClientRect();
    var nodes = document.querySelectorAll(TEXT_SEL), hide = false;
    for (var i = 0; i < nodes.length; i++) {
      var r = nodes[i].getBoundingClientRect();
      if (r.height < 2 || r.bottom < 0 || r.top > window.innerHeight) continue;
      if (parseFloat(getComputedStyle(nodes[i]).opacity) < 0.05) continue;
      if (r.bottom > pr.top - 6 && r.top < pr.bottom + 6) { hide = true; break; }
    }
    setPill(hide);
  }
  /* re-check for a moment after the page settles, until the copy stops moving */
  function pillSettleLoop() {
    evalPill();
    if (pillPass++ < 5) pillSettle = setTimeout(pillSettleLoop, 240);
  }

  function odoTick(now) {
    odoRaf = 0;
    if (jCar) { /* the little car cruises down its road, lerped like the odometer */
      var jd = jTarget - jVal;
      if (Math.abs(jd) > 0.001) {
        jVal += jd * 0.16;
        var track = window.innerHeight * 0.78 - 30;
        jCar.style.transform = 'translateY(' + (jVal * track).toFixed(1) + 'px)';
      }
    }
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
    if (jCar && Math.abs(jTarget - jVal) > 0.001 && !odoRaf) odoRaf = requestAnimationFrame(odoTick);
  }

  function onScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
    bar.style.transform = 'scaleX(' + p + ')';
    if (jFill) jFill.style.transform = 'scaleY(' + p + ')';
    jTarget = p;
    odoTarget = ODO_MAX * Math.min(1, window.scrollY / odoRunEnd);
    /* while the page moves the pill rides along; once it settles, any copy
       that would sit under the strip fades it out (never covers a line) */
    if (odoPill) {
      if (pillGone) setPill(false);
      clearTimeout(pillTimer); clearTimeout(pillSettle);
      pillPass = 0;
      pillTimer = setTimeout(pillSettleLoop, 130);
    }
    if (!odoRaf) odoRaf = requestAnimationFrame(odoTick);
  }
  function measureJourney() {
    if (sFinalEl) odoRunEnd = Math.max(1, sFinalEl.offsetTop - window.innerHeight * 0.55);
    onScroll();
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', measureJourney);
  onScroll();
  measureJourney();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measureJourney);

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
    ScrollTrigger.create({
      trigger: id,
      start: start || 'top 92%',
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
    /* photo hero: the highway drifts up slowly as the scene leaves */
    gsap.to('.hero-photo img', {
      yPercent: 10, ease: 'none',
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
  }

  /* 1 · hero: intro plays when the loader lifts — mask-rise title, staggered support copy */
  function heroIntro() {
    /* photo settles in with a slow Ken Burns push, copy rises over it */
    gsap.fromTo('.hero-photo img', { scale: 1.16, opacity: 0 }, { scale: 1.03, opacity: 1, duration: 1.8, ease: 'power2.out', delay: 0.1 });
    gsap.fromTo('.over', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.4 });
    gsap.fromTo('.mega', { yPercent: 118 }, { yPercent: 0, duration: 1.05, ease: 'power4.out', delay: 0.5 });
    gsap.fromTo('.copy-hero .sub', { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: 0.8 });
    gsap.fromTo('.scroll-cue', { opacity: 0 }, { opacity: 1, duration: 0.5, delay: 1.5, clearProps: 'opacity' });
  }
  window.__heroIntro = heroIntro;
  if (window.__loaderDone) heroIntro();
  /* single cheap scrub accent: the car drives a touch further as it leaves.
     The hero copy fades via a one-shot CSS transition instead of a scrub, so
     the big gradient-clipped title is not repainted on every scroll frame. */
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

  window.__renderCounters = function () {
    rLiters.textContent = fmt(liters.v, 1) + (lang === 'ar' ? ' لتر' : ' L');
    rTotal.textContent = fmt(Math.round(total.v)) + (lang === 'ar' ? ' ج' : ' EGP');
    cSpend.textContent = fmt(Math.round(spend.v));
    cKm.textContent = fmt(Math.round(km.v));
    cEco.textContent = fmt(eco.v, 1);
  };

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
    tl.fromTo('.final-photo img', { scale: 1.12, opacity: 0 }, { scale: 1.01, opacity: 1, duration: 1.0, ease: 'power2.out' }, 0)
      .fromTo('.tag', { rotation: -18, y: -90, opacity: 0 }, { rotation: 7, y: 0, opacity: 1, duration: 0.45, ease: 'power2.out' }, 0.15)
      .to('.tag', { rotation: -3.5, duration: 0.28, ease: 'power1.inOut' }, 0.6)
      .to('.tag', { rotation: 1.4, duration: 0.24, ease: 'power1.inOut' }, 0.88)
      .to('.tag', { rotation: 0, duration: 0.2, ease: 'power1.inOut' }, 1.12)
      .fromTo('#tagPrice', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.45, ease: 'power2.out' }, 0.65);
    copyIn('#s-final', tl, 0.3);
    tl.fromTo('.cta', { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5 }, 0.7)
      .fromTo('.tiny', { opacity: 0 }, { opacity: 1, duration: 0.35 }, 0.85);
  }, 'top 85%');

})();
