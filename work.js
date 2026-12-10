/* Work detail pages: play work/<page>.mp4 in place when that file exists.
   Put rafah.mp4 next to rafah.html and the panel plays it. No file yet: the
   poster and the "coming soon" block stay exactly as they are. */
(function () {
  var blocks = document.querySelectorAll('.video');
  Array.prototype.forEach.call(blocks, function (el) {
    var name = el.getAttribute('data-video');
    if (!name) {
      var f = (location.pathname.split('/').pop() || '').replace(/\.html?$/, '');
      if (!f) return;
      name = f + '.mp4';
    }
    var posters = el.querySelectorAll('.video__poster');
    var poster = posters.length ? posters[posters.length - 1] : null;
    var v = document.createElement('video');
    v.className = 'video__el' + (poster && poster.classList.contains('video__poster--contain') ? ' is-contain' : '');
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.setAttribute('muted', '');
    v.setAttribute('playsinline', '');
    v.setAttribute('aria-label', el.getAttribute('data-title') || '');
    v.preload = 'auto';
    if (poster) v.poster = poster.getAttribute('src');
    v.addEventListener('loadeddata', function () {
      el.classList.add('is-playing');
      el.appendChild(v);
      var p = v.play();
      if (p && p.catch) p.catch(function () {});
    });
    v.addEventListener('error', function () { el.classList.remove('is-playing'); });
    v.addEventListener('click', function () { if (v.paused) { v.play(); } else { v.pause(); } });
    v.src = name;
  });
})();
