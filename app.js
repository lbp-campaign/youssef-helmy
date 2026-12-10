(function () {
  var root = document.documentElement;
  var KEY = 'yh-lang';

  function apply(lang) {
    var isAr = lang !== 'en';
    root.setAttribute('data-lang', isAr ? 'ar' : 'en');
    root.setAttribute('lang', isAr ? 'ar' : 'en');
    root.setAttribute('dir', isAr ? 'rtl' : 'ltr');
    var btn = document.getElementById('langToggle');
    if (btn) btn.setAttribute('aria-label', isAr ? 'Switch to English' : 'التبديل إلى العربية');
  }

  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  apply(saved === 'en' ? 'en' : 'ar');

  var toggle = document.getElementById('langToggle');
  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = root.getAttribute('data-lang') === 'en' ? 'ar' : 'en';
      apply(next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();
