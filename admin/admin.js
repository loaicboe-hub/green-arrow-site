/* Green Arrow — product admin (front-end only: localStorage + export) */
(function () {
  'use strict';
  var FILE = window.GA_DATA || { whatsapp: {}, team: [], products: [], banners: {} };
  var KEY = 'ga-data-v1';
  var SECTIONS = [['meat', 'لحوم'], ['potato', 'زراعة'], ['cotton', 'أقطان'], ['solar', 'تحلية'],
                  ['frozen', 'مجمّدات'], ['feed', 'أعلاف'], ['consult', 'استشارات'], ['sudan', 'مبادرة']];
  var MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

  var data = load();
  var cur = -1;

  function load() {
    var base = JSON.parse(JSON.stringify(FILE));
    try {
      var saved = localStorage.getItem(KEY);
      if (saved) { var s = JSON.parse(saved); if (s && s.products) base.products = s.products; }
    } catch (e) {}
    base.products = base.products || [];
    base.products.forEach(function (p) {
      p.season = (p.season && p.season.length === 12) ? p.season : [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1];
      p.specs = p.specs || [];
    });
    return base;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ products: data.products })); } catch (e) {}
    state('محفوظ في المتصفح · ' + new Date().toLocaleTimeString('ar-EG'));
  }
  function state(t) { document.getElementById('ed-state').textContent = t || ''; }
  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
    return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]; }); }

  /* ---------- list ---------- */
  function renderList() {
    var out = '';
    SECTIONS.forEach(function (s) {
      var items = data.products.map(function (p, i) { return [p, i]; }).filter(function (x) { return x[0].section === s[0]; });
      if (!items.length) return;
      out += '<div class="grp"><span>' + esc(s[1]) + ' · ' + esc(s[0]) + '</span></div>';
      items.forEach(function (x) {
        out += '<button class="item' + (x[1] === cur ? ' on' : '') + '" data-i="' + x[1] + '">' +
          '<b>' + esc(x[0].title || '(بدون اسم)') + '</b><i>' + esc(x[0].slug || '') + '</i></button>';
      });
    });
    $('list').innerHTML = out || '<p class="empty">لا توجد منتجات. اضغط «منتج جديد».</p>';
    $('count').textContent = data.products.length + ' منتج';
    [].slice.call(document.querySelectorAll('.item')).forEach(function (b) {
      b.onclick = function () { open(+b.dataset.i); };
    });
  }

  /* ---------- form ---------- */
  function fillSection() {
    $('f-section').innerHTML = SECTIONS.map(function (s) {
      return '<option value="' + s[0] + '">' + s[1] + ' (' + s[0] + ')</option>';
    }).join('');
  }
  function renderSeason(season) {
    $('f-season').innerHTML = season.map(function (v, i) {
      return '<label class="m"><span>' + MONTHS[i] + '</span>' +
        '<input type="number" min="0" max="3" step="1" value="' + v + '" data-m="' + i + '"></label>';
    }).join('');
  }
  function renderSpecs(specs) {
    var rows = specs.length ? specs : [{ k: '', kEn: '', v: '', vEn: '' }];
    $('f-specs').innerHTML = rows.map(function (s, i) {
      return '<div class="spec" data-s="' + i + '">' +
        '<input placeholder="البند" value="' + esc(s.k) + '" data-f="k">' +
        '<input placeholder="label" value="' + esc(s.kEn) + '" data-f="kEn" dir="ltr">' +
        '<input placeholder="القيمة" value="' + esc(s.v) + '" data-f="v">' +
        '<input placeholder="value" value="' + esc(s.vEn) + '" data-f="vEn" dir="ltr">' +
        '<button type="button" class="x" title="حذف">×</button></div>';
    }).join('');
    [].slice.call(document.querySelectorAll('.spec .x')).forEach(function (b) {
      b.onclick = function () {
        readForm(); var i = +b.closest('.spec').dataset.s;
        data.products[cur].specs.splice(i, 1); renderSpecs(data.products[cur].specs); preview();
      };
    });
  }
  function open(i) {
    cur = i;
    var p = data.products[i];
    $('ed-title').textContent = p.title || '(منتج جديد)';
    $('f-section').value = p.section || 'meat';
    $('f-slug').value = p.slug || '';
    $('f-title').value = p.title || '';
    $('f-titleEn').value = p.titleEn || '';
    $('f-img').value = p.img || '';
    $('f-imgnote').value = p.img ? 'موجود' : '—';
    $('f-desc').value = p.desc || '';
    $('f-descEn').value = p.descEn || '';
    $('f-seasonNote').value = p.seasonNote || '';
    $('f-seasonNoteEn').value = p.seasonNoteEn || '';
    renderSeason(p.season); renderSpecs(p.specs);
    renderList(); preview(); state('');
  }
  function readForm() {
    if (cur < 0) return;
    var p = data.products[cur];
    p.section = $('f-section').value;
    p.slug = $('f-slug').value.trim();
    p.title = $('f-title').value;
    p.titleEn = $('f-titleEn').value;
    p.img = $('f-img').value;
    p.desc = $('f-desc').value;
    p.descEn = $('f-descEn').value;
    p.seasonNote = $('f-seasonNote').value;
    p.seasonNoteEn = $('f-seasonNoteEn').value;
    p.season = [].slice.call(document.querySelectorAll('#f-season input')).map(function (inp) {
      return Math.max(0, Math.min(3, parseInt(inp.value, 10) || 0));
    });
    p.specs = [].slice.call(document.querySelectorAll('.spec')).map(function (row) {
      var o = {};
      [].slice.call(row.querySelectorAll('input')).forEach(function (inp) { o[inp.dataset.f] = inp.value; });
      return o;
    }).filter(function (s) { return s.k || s.v; });
  }

  /* ---------- preview ---------- */
  function preview() {
    if (cur < 0) return;
    readForm();
    var p = data.products[cur];
    $('ed-title').textContent = p.title || '(منتج جديد)';
    $('prev-card').innerHTML =
      '<div class="pimg">' + (p.img ? '<img src="../' + esc(p.img) + '" alt="">' : '<span>لا صورة</span>') + '</div>' +
      '<div class="pb"><b>' + esc(p.title) + '</b><span>' + esc(p.specs[0] ? p.specs[0].v : '') + '</span>' +
      '<em>تفاصيل وطلب عرض سعر</em></div>';
    $('prev-head').innerHTML =
      '<div class="ph">' + esc(p.title) + '<small>' + esc(p.section) + '</small></div>' +
      '<p>' + esc(p.desc).slice(0, 220) + '</p>' +
      '<div class="bars">' + p.season.map(function (v) { return '<i style="height:' + (14 + v * 26) + '%"></i>'; }).join('') + '</div>';
  }

  /* ---------- export ---------- */
  function serialize() {
    var out = JSON.parse(JSON.stringify(data));
    var head = '/* Green Arrow — data file (exported ' + new Date().toISOString().slice(0, 16).replace('T', ' ') + ')\n' +
      '   Drop this over assets/data.js. Products, team, banners and the WhatsApp number live here. */\n';
    return head + 'window.GA_DATA = ' + JSON.stringify(out, null, 2) + ';\n';
  }
  function download(name, text, type) {
    var blob = new Blob([text], { type: type || 'text/javascript;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500);
  }

  /* ---------- wiring ---------- */
  fillSection();
  renderList();
  if (data.products.length) open(0);

  $('form').addEventListener('input', preview);
  $('form').addEventListener('submit', function (e) { e.preventDefault(); readForm(); save(); renderList(); preview(); });

  $('btn-new').onclick = function () {
    var p = { slug: 'new-product-' + (data.products.length + 1), section: 'meat', title: 'منتج جديد', titleEn: 'New product',
      img: '', desc: '', descEn: '', season: [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1], seasonNote: '', seasonNoteEn: '', specs: [] };
    data.products.push(p); save(); open(data.products.length - 1); renderList();
  };
  $('btn-del').onclick = function () {
    if (cur < 0) return;
    if (!confirm('حذف «' + (data.products[cur].title || '') + '»؟')) return;
    data.products.splice(cur, 1); save();
    cur = data.products.length ? 0 : -1;
    if (cur >= 0) open(0); else { renderList(); $('prev-card').innerHTML = ''; $('prev-head').innerHTML = ''; }
  };
  $('btn-spec').onclick = function () {
    readForm(); data.products[cur].specs.push({ k: '', kEn: '', v: '', vEn: '' });
    renderSpecs(data.products[cur].specs); preview();
  };
  $('btn-export').onclick = function () { download('data.js', serialize()); state('تم تصدير data.js'); };
  $('btn-json').onclick = function () { download('data.json', JSON.stringify(data, null, 2), 'application/json'); state('تم تصدير data.json'); };
  $('btn-reset').onclick = function () {
    if (!confirm('إرجاع البيانات لآخر نسخة في الملف؟')) return;
    localStorage.removeItem(KEY); data = load(); cur = data.products.length ? 0 : -1;
    if (cur >= 0) open(0); else renderList(); state('تمت الإعادة');
  };
  $('file').onchange = function (e) {
    var f = e.target.files[0]; if (!f) return;
    var r = new FileReader();
    r.onload = function () {
      try {
        var txt = String(r.result), obj = null;
        if (/^\s*\{/.test(txt)) obj = JSON.parse(txt);
        else {
          var m = txt.match(/window\.GA_DATA\s*=\s*([\s\S]*);?\s*$/);
          obj = JSON.parse(m ? m[1].replace(/;\s*$/, '') : txt);
        }
        if (!obj || !obj.products) throw new Error('bad file');
        data.products = obj.products;
        if (obj.whatsapp) data.whatsapp = obj.whatsapp;
        if (obj.banners) data.banners = obj.banners;
        if (obj.team) data.team = obj.team;
        save(); cur = 0; open(0); renderList(); state('تم الاستيراد');
      } catch (err) { state('الملف غير صالح'); }
    };
    r.readAsText(f);
  };
})();
