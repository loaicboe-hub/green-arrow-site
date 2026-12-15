/* Green Arrow — concept 01 : interactions */
(function () {
  'use strict';
  var doc = document.documentElement;
  var body = document.body;

  /* ---------- ready (drives hero type + logo draw) ---------- */
  function ready() { setTimeout(function () { body.classList.add('ready'); }, 90); }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ready); else window.addEventListener('load', ready);
  setTimeout(ready, 1400); /* safety: never leave the hero blank */

  /* ---------- header + progress bar ---------- */
  var hd = document.getElementById('hd');
  var bar = document.getElementById('bar');
  var hero = document.getElementById('hero');
  function onScroll() {
    var y = window.pageYOffset || doc.scrollTop || 0;
    if (hd) hd.classList.toggle('sc', y > 40);
    if (bar) {
      var h = doc.scrollHeight - window.innerHeight;
      bar.style.width = (h > 0 ? Math.min(100, (y / h) * 100) : 0) + '%';
    }
    var bm = document.getElementById('mark');
    if (bm) {
      var r = bm.getBoundingClientRect();
      var p = 1 - Math.max(0, Math.min(1, (r.top - window.innerHeight * 0.15) / (window.innerHeight * 0.75)));
      bm.style.setProperty('--p', (r.top < window.innerHeight ? p : 0).toFixed(3));
    }
  }
  var ticking = false;
  window.addEventListener('scroll', function () {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () { onScroll(); ticking = false; });
  }, { passive: true });
  onScroll();

  /* ---------- reveals ---------- */
  var rvs = [].slice.call(document.querySelectorAll('[data-rv]'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
    rvs.forEach(function (el) { io.observe(el); });
  } else {
    rvs.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- counters ---------- */
  var counters = [].slice.call(document.querySelectorAll('[data-count]'));
  function runCount(el) {
    var to = parseInt(el.dataset.count, 10) || 0, t0 = 0;
    function step(ts) {
      if (!t0) t0 = ts;
      var k = Math.min(1, (ts - t0) / 1100);
      el.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3)))).padStart(2, '0');
      if (k < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { runCount(e.target); io2.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach(function (el) { io2.observe(el); });
  } else { counters.forEach(runCount); }

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById('burger');
  var mnav = document.getElementById('mnav');
  if (burger && mnav) {
    burger.addEventListener('click', function () {
      var open = body.classList.toggle('open');
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    mnav.addEventListener('click', function (e) {
      if (e.target.closest('a')) { body.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }
    });
  }

  /* ---------- language ---------- */
  var EN = window.GA_EN || {};
  var nodes = [].slice.call(document.querySelectorAll('[data-i18n]'));
  var AR = {};
  nodes.forEach(function (el) { AR[el.dataset.i18n] = el.textContent; });
  var langBtn = document.getElementById('lang');
  var stored = null;
  try { stored = localStorage.getItem('ga-lang'); } catch (e) {}
  var lang = stored === 'en' ? 'en' : 'ar';

  function apply(next) {
    lang = next;
    var en = next === 'en';
    doc.lang = en ? 'en' : 'ar';
    doc.dir = en ? 'ltr' : 'rtl';
    nodes.forEach(function (el) {
      var k = el.dataset.i18n;
      var v = en ? (EN[k] || AR[k]) : AR[k];
      if (v != null) el.textContent = v;
    });
    if (langBtn) { langBtn.querySelector('b').textContent = en ? 'EN' : 'AR'; langBtn.querySelector('span').textContent = en ? 'AR' : 'EN'; }
    try { localStorage.setItem('ga-lang', next); } catch (e) {}
    window.dispatchEvent(new Event('resize'));
  }
  if (langBtn) {
    langBtn.addEventListener('click', function () { apply(lang === 'ar' ? 'en' : 'ar'); });
  }
  if (lang === 'en') apply('en');

  /* ---------- branch card glow follows the pointer ---------- */
  [].slice.call(document.querySelectorAll('.br-card')).forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      card.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    }, { passive: true });
  });
})();

/* ---------- activity banner: scroll parallax + light sheen ---------- */
(function () {
  var ban = document.querySelector('.aban');
  if (!ban) return;
  var img = ban.querySelector('.abimg');
  var ticking = false;
  function upd() {
    var r = ban.getBoundingClientRect();
    if (r.bottom > -200 && r.top < window.innerHeight + 200 && img) {
      var p = Math.max(-1, Math.min(1, (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight));
      img.style.setProperty('--py', (p * -26).toFixed(1) + 'px');
    }
  }
  window.addEventListener('scroll', function () {
    if (ticking) return; ticking = true;
    requestAnimationFrame(function () { upd(); ticking = false; });
  }, { passive: true });
  ban.addEventListener('pointermove', function (e) {
    var r = ban.getBoundingClientRect();
    ban.style.setProperty('--sx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
    ban.style.setProperty('--sy', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
  }, { passive: true });
  upd();
})();

/* ---------- data-driven: whatsapp, products, team, banners ---------- */
(function () {
  var D = window.GA_DATA || {};

  /* whatsapp — one number, used everywhere */
  var num = D.whatsapp && D.whatsapp.number ? String(D.whatsapp.number).replace(/[^0-9]/g, '') : '';
  var href = 'https://wa.me/' + num + (D.whatsapp && D.whatsapp.text ? '?text=' + encodeURIComponent(D.whatsapp.text) : '');
  [].slice.call(document.querySelectorAll('[data-wa]')).forEach(function (a) {
    if (num) { a.href = href; a.target = '_blank'; a.rel = 'noopener'; }
    else { a.style.display = 'none'; }
  });

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function pair(ar, en, tag, cls) {
    return '<' + tag + (cls ? ' class="' + cls + '"' : '') + '><span class="t-ar">' + esc(ar) + '</span>' +
           '<span class="t-en">' + esc(en) + '</span></' + tag + '>';
  }

  /* products */
  var pg = document.getElementById('products-grid');
  if (pg && D.products) {
    pg.innerHTML = D.products.map(function (p) {
      return '<article class="prod" data-rv>' +
        '<div class="pimg"><img src="' + esc(p.img) + '" alt="' + esc(p.title) + '" loading="lazy" decoding="async" width="1000" height="750"></div>' +
        '<div class="pbody">' + pair(p.title, p.titleEn || p.title, 'h3') +
        '<div class="pline">' + pair(p.weight, p.weightEn || p.weight, 'span') + '<i></i>' +
        pair(p.packing, p.packingEn || p.packing, 'span') + '</div>' +
        '<a class="pcta" href="product.html?p=' + esc(p.slug) + '"><span class="t-ar">تفاصيل وطلب عرض سعر</span><span class="t-en">Details and quote</span></a>' +
        '</div></article>';
    }).join('');
    [].slice.call(pg.querySelectorAll('[data-rv]')).forEach(function (el) {
      el.classList.add('in');
    });
  }

  /* team */
  var tg = document.getElementById('team-grid');
  if (tg && D.team) {
    var SIL = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">' +
      '<circle cx="12" cy="8.6" r="3.9"/><path d="M4.4 21c.7-3.9 3.9-6.1 7.6-6.1s6.9 2.2 7.6 6.1"/></svg>';
    tg.innerHTML = D.team.map(function (m) {
      var hasName = m.name && m.name.trim();
      var initials = hasName ? m.name.trim().split(/\s+/).slice(0, 2).map(function (w) { return w.charAt(0); }).join('') : '';
      var ph = m.photo
        ? '<img src="' + esc(m.photo) + '" alt="' + esc(m.name || '') + '" loading="lazy" decoding="async">'
        : (hasName ? '<span class="mono">' + esc(initials) + '</span>' : SIL);
      return '<article class="tm" data-rv>' +
        '<div class="tph">' + ph + '</div>' +
        (hasName ? pair(m.name, m.name, 'h3') : '<h3 class="ph"><span class="t-ar">الاسم هنا</span><span class="t-en">Name here</span></h3>') +
        pair(m.role || '', m.roleEn || m.role || '', 'p') +
        '</article>';
    }).join('');
    [].slice.call(tg.querySelectorAll('[data-rv]')).forEach(function (el) { el.classList.add('in'); });
  }

  /* activity banner slots */
  [].slice.call(document.querySelectorAll('[data-banner]')).forEach(function (img) {
    var k = img.getAttribute('data-banner');
    if (D.banners && D.banners[k]) img.src = D.banners[k];
  });
})();

/* ---------- product detail page (data-driven) ---------- */
(function () {
  var D = window.GA_DATA || {};
  var slug = new URLSearchParams(location.search).get('p') || document.body.getAttribute('data-product');
  if (!D.products || !D.products.length) return;
  if (!slug) slug = D.products[0].slug;
  var list = D.products, i = -1;
  for (var k = 0; k < list.length; k++) if (list[k].slug === slug) i = k;
  if (i < 0) return;
  var p = list[i];
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }
  function pair(ar, en, tag, cls) {
    return '<' + tag + (cls ? ' class="' + cls + '"' : '') + '><span class="t-ar">' + esc(ar) + '</span>' +
           '<span class="t-en">' + esc(en || ar) + '</span></' + tag + '>';
  }
  function set(sel, html) { var el = document.querySelector(sel); if (el) el.innerHTML = html; }

  var img = document.querySelector('[data-pimg]');
  if (img && p.img) { img.src = p.img; img.alt = p.title; }
  set('[data-pt]', pair(p.title, p.titleEn, 'span'));
  var SEC = { meat: ['لحوم', 'Meat'], potato: ['زراعة', 'Agriculture'], cotton: ['أقطان', 'Cotton'],
              solar: ['تحلية', 'Desalination'], frozen: ['مجمّدات', 'Frozen'], feed: ['أعلاف', 'Feed'],
              consult: ['استشارات', 'Consulting'], sudan: ['مبادرة', 'Initiative'] };
  var secName = SEC[p.section] || [p.section, p.section];
  set('[data-psec]', pair(secName[0] + ' · ' + (i + 1) + ' / ' + list.length, secName[1], 'span'));
  set('[data-pdesc]', pair(p.desc, p.descEn, 'span'));
  set('[data-pnote]', pair(p.seasonNote, p.seasonNoteEn, 'span'));

  var sp = document.querySelector('[data-pspecs]');
  if (sp && p.specs) sp.innerHTML = p.specs.map(function (s) {
    return '<li>' + pair(s.k, s.kEn, 'span') + '<b>' + pair(s.v, s.vEn, 'span') + '</b></li>';
  }).join('');

  var ch = document.querySelector('[data-pseason]');
  if (ch && p.season) {
    var M = [['يناير', 'J'], ['فبراير', 'F'], ['مارس', 'M'], ['أبريل', 'A'], ['مايو', 'M'], ['يونيو', 'J'],
             ['يوليو', 'J'], ['أغسطس', 'A'], ['سبتمبر', 'S'], ['أكتوبر', 'O'], ['نوفمبر', 'N'], ['ديسمبر', 'D']];
    ch.innerHTML = p.season.map(function (v, idx) {
      return '<div class="bar" data-v="' + v + '"><i style="height:' + (18 + v * 26) + '%"></i>' +
        '<span><span class="t-ar">' + M[idx][0] + '</span><span class="t-en">' + M[idx][1] + '</span></span></div>';
    }).join('');
  }

  var wa = D.whatsapp && String(D.whatsapp.number || '').replace(/[^0-9]/g, '');
  if (wa) {
    var msg = 'استفسار عن: ' + p.title;
    [].slice.call(document.querySelectorAll('[data-pquote]')).forEach(function (a) {
      a.href = 'https://wa.me/' + wa + '?text=' + encodeURIComponent(msg);
      a.target = '_blank'; a.rel = 'noopener';
    });
  }
})();

document.documentElement.setAttribute("data-js-ok","1");
