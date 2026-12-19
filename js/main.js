/* ==========================================================
   2027 RBG NEW YEAR KICK OFF — interactions
   ========================================================== */
(function () {
  'use strict';

  window.__rbgReady = true;

  var root = document.documentElement;
  var C = window.RBG_CONTENT || {};
  var reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  function $(s, c) { return (c || document).querySelector(s); }
  function $$(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function esc(v) {
    return String(v == null ? '' : v).replace(/[&<>"']/g, function (m) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
    });
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  /* ---------- toast ---------- */
  var toastTimer = 0;
  function toast(msg) {
    var t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('is-show'); }, 2600);
  }

  /* ---------- ScrollTrigger refresh (레이아웃 높이 변경 시) ---------- */
  var stTimer = 0;
  function refreshST() {
    if (!window.ScrollTrigger) return;
    clearTimeout(stTimer);
    stTimer = setTimeout(function () { window.ScrollTrigger.refresh(); }, 200);
  }

  /* ==========================================================
     CONTENT RENDER (js/content.js)
     ========================================================== */
  function renderContent() {
    // data-bind
    $$('[data-bind]').forEach(function (n) {
      var v = n.getAttribute('data-bind').split('.').reduce(function (o, k) { return o && o[k]; }, C);
      if (v) n.textContent = v;
    });

    // 03. message
    var m = C.message || {};
    var head = $('#msgHeadline');
    if (head) {
      String(m.headline || '').split('\n').forEach(function (line, i) {
        if (i) head.appendChild(document.createElement('br'));
        head.appendChild(document.createTextNode(line));
      });
    }
    if ($('#msgSign')) $('#msgSign').textContent = m.sign || '';
    if ($('#msgKey')) $('#msgKey').textContent = m.keyMessage || '';
    if ($('#msgBody')) {
      $('#msgBody').innerHTML = (m.body || []).map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('');
    }
    if ($('#msgDirections')) {
      $('#msgDirections').innerHTML = (m.directions || []).map(function (d, i) {
        return '<article class="card" data-reveal style="--d:' + (i % 3) * 0.1 + 's">' +
          '<span class="card__no" aria-hidden="true">' + pad(i + 1) + '</span>' +
          '<p class="card__en">' + esc(d.en) + '</p>' +
          '<h4 class="card__title">' + esc(d.title) + '</h4>' +
          '<p class="card__desc">' + esc(d.desc) + '</p></article>';
      }).join('');
    }

    // 04. vision
    if ($('#visionGrid')) {
      $('#visionGrid').innerHTML = (C.vision || []).map(function (v, i) {
        return '<article class="card" data-reveal style="--d:' + (i % 2) * 0.1 + 's">' +
          '<span class="card__no" aria-hidden="true">' + pad(i + 1) + '</span>' +
          '<div class="card__icon"><i class="' + esc(v.icon) + '" aria-hidden="true"></i></div>' +
          '<p class="card__en">' + esc(v.en) + '</p>' +
          '<h3 class="card__title">' + esc(v.title) + '</h3>' +
          '<p class="card__desc">' + esc(v.desc) + '</p>' +
          '<ul class="card__list">' + (v.points || []).map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul>' +
          '</article>';
      }).join('');
    }

    // 05. people
    if ($('#leaderGrid')) {
      $('#leaderGrid').innerHTML = (C.leaders || []).map(function (l, i) {
        var photo = l.photo
          ? '<img src="' + esc(l.photo) + '" alt="' + esc(l.name || l.role) + '" loading="lazy">'
          : '<i class="fa-solid fa-user" aria-hidden="true"></i>';
        return '<article class="card person" data-reveal style="--d:' + (i % 4) * 0.08 + 's">' +
          '<div class="person__photo">' + photo + '</div>' +
          '<p class="card__en">' + esc(l.en) + '</p>' +
          '<h4 class="person__name' + (l.name ? '' : ' is-tbd') + '">' + esc(l.name || '소개 준비 중') + '</h4>' +
          '<p class="person__role">' + esc(l.role) + '</p>' +
          '<p class="person__desc">' + esc(l.desc) + '</p></article>';
      }).join('');
    }
    if ($('#branchGrid')) {
      var branches = C.branches || [];
      $('#branchGrid').innerHTML = branches.length
        ? branches.map(function (b, i) {
          return '<article class="card" data-reveal style="--d:' + (i % 3) * 0.08 + 's">' +
            (b.photo ? '<div class="branch__photo"><img src="' + esc(b.photo) + '" alt="' + esc(b.name) + '" loading="lazy"></div>' : '') +
            '<p class="card__en">BRANCH</p>' +
            '<h4 class="card__title">' + esc(b.name) + '</h4>' +
            '<p class="card__desc">' + esc(b.desc) + '</p></article>';
        }).join('')
        : '<p class="empty" data-reveal><i class="fa-solid fa-location-dot" aria-hidden="true"></i>지점 및 구성원 소개는 준비 중입니다.</p>';
    }
    if ($('#storyLine')) {
      $('#storyLine').innerHTML = (C.story || []).map(function (s, i) {
        return '<li data-reveal style="--d:' + i * 0.1 + 's">' +
          '<p class="story__en gold-text">' + esc(s.en) + '</p>' +
          '<h4 class="story__title">' + esc(s.title) + '</h4>' +
          '<p class="story__desc">' + esc(s.desc) + '</p></li>';
      }).join('');
    }

    // 06. program
    if ($('#programList')) {
      $('#programList').innerHTML = (C.program || []).map(function (p, i) {
        return '<li class="tl" data-reveal>' +
          '<span class="tl__time">' + esc(p.time || pad(i + 1)) + '</span>' +
          '<div class="tl__body">' +
          '<p class="tl__en">' + esc(p.en) + '</p>' +
          '<h3 class="tl__title">' + esc(p.title) + '</h3>' +
          '<p class="tl__desc">' + esc(p.desc) + '</p></div></li>';
      }).join('');
    }
    if ($('#highlightGrid')) {
      $('#highlightGrid').innerHTML = (C.highlights || []).map(function (h, i) {
        return '<article class="card" data-reveal style="--d:' + (i % 3) * 0.1 + 's">' +
          '<div class="card__icon"><i class="' + esc(h.icon) + '" aria-hidden="true"></i></div>' +
          '<p class="card__en">' + esc(h.en) + '</p>' +
          '<h4 class="card__title">' + esc(h.title) + '</h4>' +
          '<p class="card__desc">' + esc(h.desc) + '</p></article>';
      }).join('');
    }

    // 07. awards
    if ($('#awardGrid')) {
      $('#awardGrid').innerHTML = (C.awards || []).map(function (a, i) {
        return '<article class="card award" data-reveal style="--d:' + (i % 3) * 0.1 + 's">' +
          '<div class="card__icon"><i class="' + esc(a.icon) + '" aria-hidden="true"></i></div>' +
          '<p class="card__en">' + esc(a.en) + '</p>' +
          '<h3 class="card__title">' + esc(a.title) + '</h3>' +
          '<p class="card__desc">' + esc(a.desc) + '</p>' +
          '<div class="award__winner"><span>WINNER</span>' +
          '<strong class="' + (a.winner ? '' : 'is-tbd') + '">' + esc(a.winner || '행사 당일 공개') + '</strong>' +
          (a.record ? '<p>' + esc(a.record) + '</p>' : '') +
          '</div></article>';
      }).join('');
    }
  }

  /* ==========================================================
     01. INTRO
     ========================================================== */
  var heroVideo = null;
  var userPaused = false;

  function playHero() {
    if (!heroVideo || heroVideo.hidden || userPaused) return;
    var p = heroVideo.play();
    if (p && p.catch) p.catch(function () { /* 자동재생 차단 시 무시 */ });
  }

  function initIntro() {
    var intro = $('#intro');
    var btn = $('#enterBtn');
    var entered = false;

    function finish(immediate) {
      if (entered) return;
      entered = true;
      root.classList.remove('intro-active');
      root.classList.add('is-entered');
      playHero();
      if (!intro) return;
      if (immediate) { intro.hidden = true; return; }
      intro.classList.add('is-leaving');
      setTimeout(function () { intro.hidden = true; }, 1300);
    }

    if (!intro || !btn) { finish(true); return; }

    // 공유 링크 등 #섹션 으로 바로 들어온 경우 인트로 생략
    var hash = (location.hash || '').slice(1);
    if (hash && hash !== 'main' && document.getElementById(hash)) { finish(true); return; }

    try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch (e) { /* noop */ }
    window.scrollTo(0, 0);

    // 2027 숫자 롤링
    $$('.digit', intro).forEach(function (d, i) {
      var target = d.getAttribute('data-d');
      var strip = el('span', 'digit__strip');
      var n = reduce ? 1 : 12 + i * 4;
      for (var k = 0; k < n; k++) {
        strip.appendChild(el('span', 'gold-text', k === n - 1 ? target : String((k * 3 + i * 7 + 1) % 10)));
      }
      d.appendChild(strip);
      if (!reduce) {
        setTimeout(function () { strip.style.transform = 'translateY(-' + (n - 1) + 'em)'; }, 350 + i * 160);
      }
    });

    setTimeout(function () { intro.classList.add('is-logo'); }, reduce ? 0 : 1700);
    setTimeout(function () {
      intro.classList.add('is-ready');
      try { btn.focus({ preventScroll: true }); } catch (e) { /* noop */ }
    }, reduce ? 50 : 2500);

    btn.addEventListener('click', function () { finish(false); });
  }

  /* ==========================================================
     02. HERO VIDEO (재생 / 음소거)
     ========================================================== */
  function initHeroVideo() {
    var v = $('#heroVideo');
    var hero = $('#main');
    var controls = $('#heroControls');
    var src = C.hero && C.hero.video;
    if (!v || !hero || !controls || !src) return;

    heroVideo = v;
    if (C.hero.poster) v.poster = C.hero.poster;
    v.src = src;
    v.hidden = false;
    controls.hidden = false;
    hero.classList.add('has-video');

    var bPlay = $('#vPlay');
    var bMute = $('#vMute');

    function sync() {
      bPlay.innerHTML = '<i class="fa-solid ' + (v.paused ? 'fa-play' : 'fa-pause') + '"></i>';
      bPlay.setAttribute('aria-label', v.paused ? '영상 재생' : '영상 일시정지');
      bMute.innerHTML = '<i class="fa-solid ' + (v.muted ? 'fa-volume-xmark' : 'fa-volume-high') + '"></i>';
      bMute.setAttribute('aria-label', v.muted ? '소리 켜기' : '음소거');
    }

    bPlay.addEventListener('click', function () {
      if (v.paused) { userPaused = false; playHero(); } else { userPaused = true; v.pause(); }
    });
    bMute.addEventListener('click', function () { v.muted = !v.muted; sync(); });
    v.addEventListener('play', sync);
    v.addEventListener('pause', sync);
    v.addEventListener('error', function () {
      v.hidden = true; controls.hidden = true; hero.classList.remove('has-video'); heroVideo = null;
    });

    // 화면 밖에서는 자동 일시정지
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!heroVideo) return;
          if (en.isIntersecting) { if (root.classList.contains('is-entered')) playHero(); }
          else if (!v.paused) { v.pause(); }
        });
      }, { threshold: 0.15 }).observe(hero);
    }
    sync();
  }

  /* ==========================================================
     3D GOLD PARTICLE FIELD (canvas)
     ========================================================== */
  function initFx() {
    var cv = $('#fx');
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext('2d');
    var w = 0, h = 0, raf = 0, t = 0;
    var mx = 0, my = 0, tx = 0, ty = 0;
    var pts = [];
    var small = window.innerWidth < 700;

    function build() {
      pts = [];
      var i, a;
      var nField = small ? 110 : 240;
      for (i = 0; i < nField; i++) {
        var u = Math.random() * 2 - 1;
        var th = Math.random() * Math.PI * 2;
        var r = 1.15 + Math.random() * 1.7;
        var s = Math.sqrt(1 - u * u);
        pts.push({ x: r * s * Math.cos(th), y: r * u, z: r * s * Math.sin(th), s: Math.random() * 1.2 + 0.4, ring: 0 });
      }
      // 기울어진 두 개의 골드 링
      var rings = [{ r: 1.02, tilt: 1.12, n: small ? 70 : 130 }, { r: 1.36, tilt: -0.55, n: small ? 80 : 150 }];
      rings.forEach(function (rg) {
        var ct = Math.cos(rg.tilt), st = Math.sin(rg.tilt);
        for (i = 0; i < rg.n; i++) {
          a = (i / rg.n) * Math.PI * 2;
          var x = rg.r * Math.cos(a), z = rg.r * Math.sin(a);
          pts.push({ x: x, y: -z * st, z: z * ct, s: 1.1, ring: 1 });
        }
      });
    }

    function resize() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth; h = window.innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function draw() {
      mx += (tx - mx) * 0.04; my += (ty - my) * 0.04;
      var sc = window.pageYOffset || 0;
      var ay = t * 0.1 + mx * 0.5 + sc * 0.0005;
      var ax = 0.22 + my * 0.3;
      var cy = Math.cos(ay), sy = Math.sin(ay), cx = Math.cos(ax), sx = Math.sin(ax);
      var f = Math.min(w, h) * 0.92;
      var ox = w / 2, oy = h * 0.46;

      ctx.clearRect(0, 0, w, h);

      var g = ctx.createRadialGradient(ox, oy, 0, ox, oy, f * 0.75);
      g.addColorStop(0, 'rgba(212,175,55,0.16)');
      g.addColorStop(0.5, 'rgba(212,175,55,0.04)');
      g.addColorStop(1, 'rgba(212,175,55,0)');
      ctx.globalAlpha = 1;
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      for (var i = 0; i < pts.length; i++) {
        var p = pts[i];
        var x1 = p.x * cy - p.z * sy;
        var z1 = p.x * sy + p.z * cy;
        var y1 = p.y * cx - z1 * sx;
        var z2 = p.y * sx + z1 * cx;
        var d = z2 + 3.6;
        if (d < 0.9) continue;
        var k = f / d;
        var px = ox + x1 * k, py = oy + y1 * k;
        if (px < -10 || px > w + 10 || py < -10 || py > h + 10) continue;
        var depth = 1 - (z2 + 2.9) / 5.8;            // 0(far) ~ 1(near)
        var size = Math.max(0.35, p.s * 2.5 / d);
        ctx.globalAlpha = Math.max(0.06, Math.min(1, (p.ring ? 0.3 : 0.12) + depth * 0.75));
        ctx.fillStyle = p.ring ? '#f6e3a1' : '#d4af37';
        ctx.beginPath();
        ctx.arc(px, py, size, 0, 6.2832);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function loop() {
      t += 0.016;
      draw();
      raf = requestAnimationFrame(loop);
    }
    function start() { if (!raf && !reduce && !document.hidden) raf = requestAnimationFrame(loop); }
    function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

    build(); resize(); draw();
    start();

    window.addEventListener('resize', function () { resize(); if (reduce) draw(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) stop(); else start(); });
    window.addEventListener('pointermove', function (e) {
      tx = (e.clientX / w - 0.5) * 2; ty = (e.clientY / h - 0.5) * 2;
    }, { passive: true });

    return cv;
  }

  /* ==========================================================
     SCROLL: header / progress / to-top / reveal / nav
     ========================================================== */
  function initScroll(fxCanvas) {
    var header = $('#header');
    var bar = $('#progressBar');
    var toTop = $('#toTop');
    var ticking = false;

    function update() {
      ticking = false;
      var y = window.pageYOffset || 0;
      var max = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle('is-scrolled', y > 40);
      if (bar) bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
      if (toTop) toTop.classList.toggle('is-show', y > window.innerHeight * 0.8);
      if (fxCanvas) fxCanvas.style.opacity = String(Math.max(0.42, 1 - y / (window.innerHeight * 1.4)));
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener('resize', update);
    update();

    if (toTop) toTop.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }); });

    // reveal
    var targets = $$('[data-reveal]');
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          var n = en.target;
          io.unobserve(n);
          n.classList.add('is-in');
          // 등장 후에는 카드 고유의 hover 트랜지션이 동작하도록 속성 제거
          setTimeout(function () { n.removeAttribute('data-reveal'); }, 2000);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      targets.forEach(function (n) { io.observe(n); });
    } else {
      targets.forEach(function (n) { n.classList.add('is-in'); });
    }

    // nav
    var nav = $('#nav');
    var toggle = $('#navToggle');
    var links = $$('.nav a');

    function setNav(open) {
      if (!nav || !toggle) return;
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? '메뉴 닫기' : '메뉴 열기');
      document.body.style.overflow = open ? 'hidden' : '';
    }
    if (toggle) toggle.addEventListener('click', function () { setNav(!nav.classList.contains('is-open')); });
    links.forEach(function (a) { a.addEventListener('click', function () { setNav(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav && nav.classList.contains('is-open')) setNav(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080 && nav && nav.classList.contains('is-open')) setNav(false);
    });

    if ('IntersectionObserver' in window) {
      var map = {};
      links.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
      var sio = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (l) { l.classList.remove('is-active'); });
          if (map[en.target.id]) map[en.target.id].classList.add('is-active');
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      $$('main > section[id]').forEach(function (s) { sio.observe(s); });
    }

    // GSAP 스크롤 연출 (대형 타이포 패럴랙스)
    if (window.gsap && window.ScrollTrigger && !reduce) {
      var gsap = window.gsap;
      gsap.registerPlugin(window.ScrollTrigger);
      $$('.sec-ghost').forEach(function (g) {
        var dir = Number(g.getAttribute('data-dir')) || 1;
        gsap.fromTo(g, { xPercent: -50, x: 150 * dir }, {
          xPercent: -50, x: -150 * dir, ease: 'none',
          scrollTrigger: { trigger: g.parentNode, start: 'top bottom', end: 'bottom top', scrub: 0.6 }
        });
      });
      gsap.to('.hero__content', {
        yPercent: -14, opacity: 0.15, ease: 'none',
        scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true }
      });
      window.addEventListener('load', refreshST);
    }
  }

  /* ==========================================================
     08. 2027 PROMISE (Table API: tables/promises)
     ========================================================== */
  function initPromise() {
    var form = $('#promiseForm');
    var listEl = $('#pList');
    if (!form || !listEl) return;

    var TABLE = 'tables/promises';
    var PAGE = 6;
    var CHEER_KEY = 'rbg2027_cheered';
    var items = [];
    var filter = 'all';
    var visible = PAGE;
    var loaded = false;

    var iName = $('#pName'), iTeam = $('#pTeam'), iMsg = $('#pMsg');
    var count = $('#pCount'), total = $('#pTotal'), more = $('#pMore'), submit = $('#pSubmit');
    var tabs = $$('#pTabs button');

    var hints = {
      '새해 다짐': '2027년, 나의 다짐을 적어주세요',
      '목표 공유': '올해 꼭 이루고 싶은 목표를 공유해 주세요',
      '응원 메시지': '동료들에게 응원의 한마디를 남겨주세요'
    };

    function cheered() {
      try { return JSON.parse(localStorage.getItem(CHEER_KEY) || '[]') || []; } catch (e) { return []; }
    }
    function markCheered(id) {
      try {
        var a = cheered();
        if (a.indexOf(id) < 0) { a.push(id); localStorage.setItem(CHEER_KEY, JSON.stringify(a)); }
      } catch (e) { /* 저장 불가 환경은 무시 */ }
    }

    function fmtDate(ms) {
      var d = new Date(Number(ms));
      if (!ms || isNaN(d.getTime())) return '';
      return d.getFullYear() + '.' + pad(d.getMonth() + 1) + '.' + pad(d.getDate());
    }

    function card(r) {
      var c = el('article', 'p-card');
      c.appendChild(el('span', 'p-card__cat', r.category || '새해 다짐'));
      c.appendChild(el('p', 'p-card__msg', r.message || ''));

      var foot = el('div', 'p-card__foot');
      var who = el('p', 'p-card__who');
      who.appendChild(el('strong', '', r.name || '익명'));
      var meta = [r.team, fmtDate(r.created_at)].filter(Boolean).join(' · ');
      if (meta) who.appendChild(document.createTextNode(meta));
      foot.appendChild(who);

      var done = cheered().indexOf(r.id) >= 0;
      var b = el('button', 'p-card__cheer');
      b.type = 'button';
      b.setAttribute('aria-pressed', done ? 'true' : 'false');
      b.setAttribute('aria-label', '응원하기');
      var ic = el('i', 'fa-solid fa-heart');
      ic.setAttribute('aria-hidden', 'true');
      var num = el('span', '', String(Number(r.cheers) || 0));
      b.appendChild(ic); b.appendChild(num);
      b.addEventListener('click', function () { cheer(r, b, num); });
      foot.appendChild(b);

      c.appendChild(foot);
      return c;
    }

    function render() {
      var list = filter === 'all' ? items : items.filter(function (x) { return x.category === filter; });
      if (total) total.textContent = String(items.length);
      listEl.textContent = '';
      if (!list.length) {
        var e = el('p', 'empty');
        var i = el('i', 'fa-solid fa-pen-nib');
        i.setAttribute('aria-hidden', 'true');
        e.appendChild(i);
        e.appendChild(document.createTextNode(filter === 'all' ? '첫 번째 2027 다짐을 남겨주세요.' : '아직 등록된 글이 없습니다.'));
        listEl.appendChild(e);
      } else {
        list.slice(0, visible).forEach(function (r) { listEl.appendChild(card(r)); });
      }
      if (more) more.hidden = list.length <= visible;
      refreshST();
    }

    function showError() {
      listEl.textContent = '';
      var e = el('p', 'empty');
      var i = el('i', 'fa-solid fa-triangle-exclamation');
      i.setAttribute('aria-hidden', 'true');
      e.appendChild(i);
      e.appendChild(document.createTextNode('다짐 목록을 불러오지 못했습니다. '));
      var b = el('button', 'btn btn--line btn--sm');
      b.type = 'button';
      b.style.marginTop = '16px';
      b.appendChild(el('span', '', '다시 시도'));
      b.addEventListener('click', load);
      e.appendChild(document.createElement('br'));
      e.appendChild(b);
      listEl.appendChild(e);
      if (more) more.hidden = true;
    }

    async function load() {
      listEl.textContent = '';
      listEl.appendChild(el('p', 'empty', '불러오는 중…'));
      try {
        var all = [], page = 1, tot = 0;
        do {
          var res = await fetch(TABLE + '?page=' + page + '&limit=100');
          if (!res.ok) throw new Error('load ' + res.status);
          var j = await res.json();
          var rows = Array.isArray(j.data) ? j.data : [];
          all = all.concat(rows);
          tot = Number(j.total) || all.length;
          if (!rows.length) break;
          page++;
        } while (all.length < tot && page <= 10);

        items = all.filter(function (r) { return r && r.id && r.deleted !== true; });
        items.sort(function (a, b) { return (Number(b.created_at) || 0) - (Number(a.created_at) || 0); });
        loaded = true;
        render();
      } catch (err) {
        console.error(err);
        showError();
      }
    }

    async function cheer(r, btn, num) {
      if (btn.getAttribute('aria-pressed') === 'true') { toast('이미 응원한 글입니다.'); return; }
      if (btn.disabled) return;
      btn.disabled = true;
      var next = (Number(r.cheers) || 0) + 1;
      try {
        var res = await fetch(TABLE + '/' + encodeURIComponent(r.id), {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ cheers: next })
        });
        if (!res.ok) throw new Error('cheer ' + res.status);
        r.cheers = next;
        num.textContent = String(next);
        btn.setAttribute('aria-pressed', 'true');
        markCheered(r.id);
      } catch (err) {
        console.error(err);
        toast('응원을 반영하지 못했습니다. 잠시 후 다시 시도해 주세요.');
      } finally {
        btn.disabled = false;
      }
    }

    // 입력 보조
    iMsg.addEventListener('input', function () {
      count.textContent = String(iMsg.value.length);
      iMsg.parentNode.classList.remove('is-error');
    });
    iName.addEventListener('input', function () { iName.parentNode.classList.remove('is-error'); });
    $$('input[name="category"]', form).forEach(function (rd) {
      rd.addEventListener('change', function () { if (rd.checked) iMsg.placeholder = hints[rd.value] || ''; });
    });

    form.addEventListener('submit', async function (e) {
      e.preventDefault();
      if (submit.disabled) return;

      var name = iName.value.trim().slice(0, 20);
      var team = iTeam.value.trim().slice(0, 30);
      var message = iMsg.value.trim().slice(0, 200);
      var checked = $('input[name="category"]:checked', form);
      var category = checked && hints[checked.value] ? checked.value : '새해 다짐';

      iName.parentNode.classList.toggle('is-error', !name);
      iMsg.parentNode.classList.toggle('is-error', !message);
      if (!name) { toast('이름을 입력해 주세요.'); iName.focus(); return; }
      if (!message) { toast('내용을 입력해 주세요.'); iMsg.focus(); return; }

      submit.disabled = true;
      try {
        var res = await fetch(TABLE, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name: name, team: team, category: category, message: message, cheers: 0 })
        });
        if (!res.ok) throw new Error('save ' + res.status);
        var rec = await res.json();
        if (!rec || !rec.id) throw new Error('save: no record');
        if (!rec.created_at) rec.created_at = Date.now();

        if (!loaded) { await load(); }
        if (!items.some(function (x) { return x.id === rec.id; })) items.unshift(rec);

        filter = 'all';
        visible = Math.max(visible, PAGE);
        tabs.forEach(function (t) { t.classList.toggle('is-active', t.getAttribute('data-filter') === 'all'); });
        render();

        form.reset();
        count.textContent = '0';
        iMsg.placeholder = hints['새해 다짐'];
        toast('2027 다짐이 등록되었습니다.');
      } catch (err) {
        console.error(err);
        toast('등록에 실패했습니다. 잠시 후 다시 시도해 주세요.');
      } finally {
        submit.disabled = false;
      }
    });

    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        if (!loaded) return;
        filter = t.getAttribute('data-filter');
        visible = PAGE;
        tabs.forEach(function (x) { x.classList.toggle('is-active', x === t); });
        render();
      });
    });
    if (more) more.addEventListener('click', function () { visible += PAGE; render(); });

    load();
  }

  /* ==========================================================
     09. GALLERY + LIGHTBOX
     ========================================================== */
  function initGallery() {
    var grid = $('#galleryGrid');
    var lb = $('#lightbox');
    if (!grid || !lb) return;

    var media = $('#lbMedia'), cap = $('#lbCap');
    var bPrev = $('#lbPrev'), bNext = $('#lbNext'), bClose = $('#lbClose');
    var filter = 'all';
    var cur = 0;
    var lastFocus = null;

    var items = (C.gallery || []).map(function (g, i) {
      var type = g.type === 'video' ? 'video' : 'photo';
      var yt = type === 'video' && /^[\w-]{6,20}$/.test(g.youtube || '') ? g.youtube : '';
      var has = !!(g.src || yt);
      var thumb = type === 'photo' ? (g.src || '') : (g.poster || (yt ? 'https://i.ytimg.com/vi/' + yt + '/hqdefault.jpg' : ''));

      var n = document.createElement(has ? 'button' : 'div');
      if (has) n.type = 'button';
      n.className = 'g-item' +
        (g.size === 'wide' ? ' g-item--wide' : g.size === 'tall' ? ' g-item--tall' : '') +
        (has ? '' : ' is-empty');
      n.setAttribute('data-type', type);
      n.setAttribute('data-reveal', '');
      n.style.setProperty('--d', (i % 4) * 0.06 + 's');
      n.innerHTML =
        (thumb ? '<img src="' + esc(thumb) + '" alt="" loading="lazy">' : '') +
        '<span class="g-item__icon"><i class="fa-solid ' + (type === 'video' ? 'fa-play' : 'fa-image') + '" aria-hidden="true"></i></span>' +
        '<span class="g-item__cap"><b>' + esc(g.title) + '</b><small>' +
        esc(has ? (g.caption || '') : [g.caption, '업로드 예정'].filter(Boolean).join(' · ')) + '</small></span>';

      var item = { g: g, type: type, yt: yt, has: has, node: n };
      if (has) {
        n.setAttribute('aria-label', (g.title || '') + ' ' + (type === 'video' ? '영상 재생' : '사진 크게 보기'));
        n.addEventListener('click', function () { open(item); });
      }
      grid.appendChild(n);
      return item;
    });

    if (!items.length) {
      grid.innerHTML = '<p class="empty"><i class="fa-solid fa-images" aria-hidden="true"></i>갤러리 콘텐츠는 행사 후 업로드됩니다.</p>';
    }

    function viewable() {
      return items.filter(function (it) { return it.has && (filter === 'all' || it.type === filter); });
    }

    function show(idx) {
      var list = viewable();
      if (!list.length) return;
      cur = (idx + list.length) % list.length;
      var it = list[cur];
      media.textContent = '';

      if (it.type === 'photo') {
        var img = document.createElement('img');
        img.src = it.g.src;
        img.alt = it.g.title || '';
        media.appendChild(img);
      } else if (it.yt) {
        var f = document.createElement('iframe');
        f.src = 'https://www.youtube-nocookie.com/embed/' + it.yt + '?autoplay=1&rel=0&playsinline=1';
        f.title = it.g.title || 'video';
        f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        f.allowFullscreen = true;
        media.appendChild(f);
      } else {
        var v = document.createElement('video');
        v.controls = true;
        v.autoplay = true;
        v.setAttribute('playsinline', '');
        v.setAttribute('webkit-playsinline', '');
        if (it.g.poster) v.poster = it.g.poster;
        var s = document.createElement('source');
        s.src = it.g.src;
        s.type = 'video/mp4';
        v.appendChild(s);
        media.appendChild(v);
      }

      cap.textContent = '';
      cap.appendChild(el('b', '', it.g.title || ''));
      cap.appendChild(document.createTextNode(it.g.caption || ''));
      bPrev.hidden = bNext.hidden = list.length < 2;
    }

    function open(item) {
      lastFocus = document.activeElement;
      lb.hidden = false;
      document.body.style.overflow = 'hidden';
      show(viewable().indexOf(item));
      bClose.focus();
    }
    function close() {
      media.textContent = '';
      lb.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    bClose.addEventListener('click', close);
    bPrev.addEventListener('click', function () { show(cur - 1); });
    bNext.addEventListener('click', function () { show(cur + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) close(); });
    document.addEventListener('keydown', function (e) {
      if (lb.hidden) return;
      if (e.key === 'Escape') close();
      else if (e.key === 'ArrowLeft') show(cur - 1);
      else if (e.key === 'ArrowRight') show(cur + 1);
    });

    var tabs = $$('#gTabs button');
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        filter = t.getAttribute('data-filter');
        tabs.forEach(function (x) { x.classList.toggle('is-active', x === t); });
        items.forEach(function (it) { it.node.hidden = !(filter === 'all' || it.type === filter); });
        refreshST();
      });
    });
  }

  /* ==========================================================
     SNS SHARE
     ========================================================== */
  function initShare() {
    var url = location.href.split('#')[0];
    var title = '2027 RBG NEW YEAR KICK OFF';
    var text = title + ' — A NEW BEGINNING, A GREATER RBG';

    function pop(u) { window.open(u, '_blank', 'noopener,noreferrer,width=600,height=640'); }

    function copy() {
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = url;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
        document.body.removeChild(ta);
        toast(ok ? '링크가 복사되었습니다.' : '링크 복사에 실패했습니다. 주소창의 주소를 복사해 주세요.');
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).then(function () { toast('링크가 복사되었습니다.'); }, fallback);
      } else { fallback(); }
    }

    $$('[data-share]').forEach(function (b) {
      var kind = b.getAttribute('data-share');
      if (kind === 'native') {
        if (!navigator.share) return;
        b.hidden = false;
      }
      b.addEventListener('click', function () {
        if (kind === 'native') {
          navigator.share({ title: title, text: text, url: url }).catch(function () { /* 취소 */ });
        } else if (kind === 'facebook') {
          pop('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url));
        } else if (kind === 'x') {
          pop('https://twitter.com/intent/tweet?text=' + encodeURIComponent(text) + '&url=' + encodeURIComponent(url));
        } else if (kind === 'band') {
          pop('https://band.us/plugin/share?body=' + encodeURIComponent(text + '\n' + url) + '&route=' + encodeURIComponent(location.hostname));
        } else if (kind === 'copy') {
          copy();
        }
      });
    });
  }

  /* ==========================================================
     BOOT
     ========================================================== */
  function safe(name, fn) {
    try { return fn(); } catch (e) { console.error('[RBG] ' + name, e); return null; }
  }

  function boot() {
    safe('content', renderContent);
    safe('gallery', initGallery);
    safe('heroVideo', initHeroVideo);
    var fx = safe('fx', initFx);
    safe('scroll', function () { initScroll(fx); });
    safe('promise', initPromise);
    safe('share', initShare);
    safe('intro', initIntro);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
