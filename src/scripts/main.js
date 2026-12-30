document.documentElement.classList.add('js');
var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function toggleTheme() {
  var cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', cur);
  localStorage.setItem('theme', cur);
}
function togglePanel(btn, id) {
  var el = document.getElementById(id); if (!el) return;
  el.classList.toggle('open'); btn.classList.toggle('on');
}
function copyBib(btn) {
  var code = btn.parentNode.querySelector('code').innerText;
  navigator.clipboard.writeText(code).then(function () {
    var old = btn.innerHTML; btn.innerHTML = '<i class="fa-solid fa-check"></i> Copied';
    setTimeout(function () { btn.innerHTML = old; }, 1500);
  });
}

/* BibTeX: dùng nội dung nhập trong admin nếu có, nếu không thì tự sinh từ dữ liệu bài báo */
var VI = /[ăâđêôơưàáảãạằắẳẵặầấẩẫậèéẻẽẹềếểễệìíỉĩịòóỏõọồốổỗộờớởỡợùúủũụừứửữựỳýỷỹỵ]/i;
function bibName(n) {
  n = n.replace(/\*/g, '').trim();
  if (!n) return '';
  if (VI.test(n)) return '{' + n + '}';                 // tên tiếng Việt viết đầy đủ: giữ nguyên
  var parts = n.split(/\s+/); if (parts.length < 2) return n;
  var last = parts.pop(); return last + ', ' + parts.join(' ');
}
function makeBib(li) {
  var d = li.dataset, type = li.getAttribute('data-type');
  var authors = d.authors.split(',').map(bibName).filter(Boolean);
  var first = authors[0] || 'anon';
  var fam = (first.indexOf(',') > -1 ? first.split(',')[0] : first.replace(/[{}]/g, '').split(' ')[0]);
  var key = (fam.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').replace(/[^a-z]/gi, '') + d.year +
    (d.title.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').match(/[a-z]{4,}/i) || [''])[0]).toLowerCase();
  var venue = d.venue.replace(/,\s*(vol\.|no\.|pp\.|article|\d).*$/i, '');
  var isArticle = type === 'journal' || /^(T[ạa]p ch[íi])/i.test(venue);
  var f = [['title', '{' + d.title + '}'], ['author', authors.join(' and ')], [isArticle ? 'journal' : 'booktitle', venue], ['year', d.year]];
  var m;
  if ((m = d.venue.match(/vol\.\s*([\w-]+)/i))) f.push(['volume', m[1]]);
  if ((m = d.venue.match(/no\.\s*(\w+)/i))) f.push(['number', m[1]]);
  if ((m = d.venue.match(/pp\.\s*([\w–-]+)/i))) f.push(['pages', m[1].replace('–', '--')]);
  if (d.doi) f.push(['doi', d.doi]);
  return '@' + (isArticle ? 'article' : 'inproceedings') + '{' + key + ',\n' +
    f.map(function (x) { return '  ' + x[0] + ' = {' + x[1] + '}'; }).join(',\n') + '\n}';
}
function toggleBib(btn, id) {
  var el = document.getElementById(id); if (!el) return;
  var code = el.querySelector('code');
  if (!code.textContent.trim()) code.textContent = makeBib(btn.closest('.pub'));
  togglePanel(btn, id);
}

/* header shadow + back-to-top */
(function () {
  var header = document.querySelector('.site-header'), top = document.querySelector('.to-top');
  function onScroll() { var y = window.scrollY; header && header.classList.toggle('scrolled', y > 10); top && top.classList.toggle('show', y > 500); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
})();

/* reveal on scroll */
(function () {
  var els = document.querySelectorAll('.reveal, .fig');
  if (!('IntersectionObserver' in window) || reduceMotion) { els.forEach(function (e) { e.classList.add('in'); }); return; }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.06, rootMargin: '0px 0px -30px 0px' });
  els.forEach(function (e) { io.observe(e); });
})();

/* publication filter + search */
(function () {
  var chips = document.querySelectorAll('.filter .chip[data-filter]'), idx = document.querySelector('.chip-idx'), search = document.getElementById('pub-search');
  if (!chips.length) return;
  var type = 'all', scie = false;
  function apply() {
    var q = (search && search.value || '').toLowerCase().trim(), any = false;
    document.querySelectorAll('.pub[data-type]').forEach(function (p) {
      var ok = (type === 'all' || p.getAttribute('data-type') === type) &&
               (!scie || (p.getAttribute('data-index') || '').indexOf('scie') > -1) &&
               (!q || p.getAttribute('data-search').indexOf(q) > -1);
      p.style.display = ok ? '' : 'none'; if (ok) { any = true; p.classList.add('in'); }
    });
    document.querySelectorAll('.year-group').forEach(function (g) {
      g.style.display = Array.prototype.some.call(g.querySelectorAll('.pub'), function (p) { return p.style.display !== 'none'; }) ? '' : 'none';
    });
    var em = document.querySelector('.empty-msg'); if (em) em.hidden = any;
  }
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      chips.forEach(function (c) { c.classList.remove('active'); }); chip.classList.add('active');
      type = chip.getAttribute('data-filter'); apply();
    });
  });
  idx && idx.addEventListener('click', function () { scie = !scie; idx.classList.toggle('active', scie); apply(); });
  search && search.addEventListener('input', apply);
})();

/* ---- bilingual EN/VI ---- */
function applyLang(l){
  var h=document.documentElement;h.setAttribute('data-lang',l);h.setAttribute('lang',l);
  document.querySelectorAll('[data-ph-en]').forEach(function(el){el.placeholder=el.getAttribute('data-ph-'+l)||el.getAttribute('data-ph-en');});
}
function toggleLang(){
  var l=document.documentElement.getAttribute('data-lang')==='vi'?'en':'vi';
  try{localStorage.setItem('lang',l);}catch(e){}
  applyLang(l);
}
document.addEventListener('DOMContentLoaded',function(){applyLang(document.documentElement.getAttribute('data-lang')||'en');});

/* các hàm được gọi từ thuộc tính onclick trong HTML */
Object.assign(window, { toggleLang, toggleTheme, togglePanel, toggleBib, copyBib });
