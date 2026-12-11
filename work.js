/* Work detail pages: a work's own demo file plays in place inside its panel.
   The panel keeps its poster and play mark until the first click, then the
   video fills the panel and loops. No controls, no embed, no click-through.
   The file lives next to the page: work/rafah.html plays work/rafah.mp4. */
(function () {
  var blocks = document.querySelectorAll('.video');
  Array.prototype.forEach.call(blocks, function (el) {
    var v = el.querySelector('.video__el');
    if (!v) return;
    var ready = v.readyState >= 1;
    if (ready) el.classList.add('has-video');
    v.addEventListener('loadedmetadata', function () { ready = true; el.classList.add('has-video'); });
    v.addEventListener('canplay', function () { ready = true; el.classList.add('has-video'); });
    v.addEventListener('error', function () { ready = false; el.classList.remove('has-video', 'is-playing'); });
    el.addEventListener('click', function (e) {
      if (!ready) return;
      e.preventDefault();
      if (!el.classList.contains('is-playing')) {
        el.classList.add('is-playing');
        var p = v.play();
        if (p && p.catch) p.catch(function () { el.classList.remove('is-playing'); });
        return;
      }
      if (v.paused) { v.play(); } else { v.pause(); }
    });
  });
})();
