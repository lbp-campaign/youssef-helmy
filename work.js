/* Work detail pages: swap the video placeholder for the real embed.
   Put the YouTube id (or a full YouTube URL) in data-youtube on the .video block. */
(function () {
  var blocks = document.querySelectorAll('.video[data-youtube]');
  Array.prototype.forEach.call(blocks, function (el) {
    var raw = (el.getAttribute('data-youtube') || '').trim();
    if (!raw) return;
    var id = raw;
    var m = raw.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([A-Za-z0-9_-]{6,})/);
    if (m) id = m[1];
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + id + '?rel=0';
    frame.title = el.getAttribute('data-title') || 'Video';
    frame.loading = 'lazy';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
    frame.setAttribute('allowfullscreen', '');
    el.classList.add('is-playing');
    el.innerHTML = '';
    el.appendChild(frame);
  });
})();
