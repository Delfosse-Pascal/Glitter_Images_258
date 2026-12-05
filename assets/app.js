/* app.js — toolbar + lightbox + thème + police + popup musique.
   Tout via délégation document → survit à menu.js qui réécrit header.innerHTML. */
(function () {
  'use strict';

  /* === Thème : restauré aussi par script <head>, ici en filet de sécurité === */
  try {
    var t = localStorage.getItem('bb_theme');
    if (t) document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.setAttribute('data-theme', 'dark');
  } catch (e) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }

  /* === Police : 5 cycles, 1ère = calligraphique === */
  var FONTS = [
    "'Cinzel', 'UnifrakturCook', 'Georgia', serif",
    "'Georgia', 'Times New Roman', serif",
    "'Trebuchet MS', 'Verdana', sans-serif",
    "'Courier New', 'Consolas', monospace",
    "'Palatino Linotype', 'Book Antiqua', serif"
  ];
  function applyFont(idx) {
    if (idx < 0 || idx >= FONTS.length) idx = 0;
    document.documentElement.style.setProperty('--font-app', FONTS[idx]);
  }
  try {
    var f = parseInt(localStorage.getItem('bb_font') || '0', 10);
    applyFont(isNaN(f) ? 0 : f);
  } catch (e) { applyFont(0); }

  function cycleFont() {
    var cur = 0;
    try {
      cur = parseInt(localStorage.getItem('bb_font') || '0', 10) || 0;
    } catch (e) { cur = 0; }
    cur = (cur + 1) % FONTS.length;
    try { localStorage.setItem('bb_font', String(cur)); } catch (e) { }
    applyFont(cur);
  }

  function toggleTheme() {
    var cur = document.documentElement.getAttribute('data-theme') || 'dark';
    var next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('bb_theme', next); } catch (e) { }
  }

  function bbDepth() {
    var meta = document.querySelector('meta[name="bb-depth"]');
    var d = meta ? parseInt(meta.getAttribute('content') || '0', 10) : 0;
    return isNaN(d) || d < 0 ? 0 : d;
  }
  function computeHome() {
    var d = bbDepth();
    return d <= 0 ? 'index.html' : ('../'.repeat(d) + 'index.html');
  }
  function computePlayer() {
    var d = bbDepth();
    if (d === 0) return 'musique/player.html';
    return '../'.repeat(d) + 'musique/player.html';
  }
  function openMusicWindow() {
    var url = computePlayer();
    var features = 'width=480,height=640,menubar=no,toolbar=no,location=no,status=no,resizable=yes,scrollbars=yes';
    var w = window.open(url, 'bb_music_player', features);
    if (w) { try { w.focus(); } catch (e) { } }
  }

  /* === Délégation document : survit à menu.js === */
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest
      ? e.target.closest('#btn-music, #btn-font, #btn-home, #btn-theme')
      : null;
    if (!btn) return;
    e.preventDefault();
    switch (btn.id) {
      case 'btn-music': openMusicWindow(); break;
      case 'btn-font':  cycleFont(); break;
      case 'btn-home':  window.location.href = computeHome(); break;
      case 'btn-theme': toggleTheme(); break;
    }
  });

  /* Expose pour test live */
  window.bb = {
    openMusicWindow: openMusicWindow,
    cycleFont: cycleFont,
    toggleTheme: toggleTheme,
    computeHome: computeHome,
    computePlayer: computePlayer,
    FONTS: FONTS
  };

  /* === Lightbox === */
  var lb = null, lbImg, lbCaption, lbItems = [], lbIdx = 0;
  function ensureLightbox() {
    if (lb) return;
    lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.innerHTML =
      '<button class="lb-close" type="button" aria-label="Fermer">&times;</button>' +
      '<button class="lb-nav lb-prev" type="button" aria-label="Précédent">&#9664;</button>' +
      '<img alt="">' +
      '<button class="lb-nav lb-next" type="button" aria-label="Suivant">&#9654;</button>' +
      '<div class="lb-caption"></div>';
    document.body.appendChild(lb);
    lbImg = lb.querySelector('img');
    lbCaption = lb.querySelector('.lb-caption');
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
    lb.querySelector('.lb-close').addEventListener('click', closeLb);
    lb.querySelector('.lb-prev').addEventListener('click', function (e) { e.stopPropagation(); navLb(-1); });
    lb.querySelector('.lb-next').addEventListener('click', function (e) { e.stopPropagation(); navLb(1); });
  }
  function openLb(idx) {
    ensureLightbox();
    lbIdx = idx;
    showLb();
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLb() {
    if (!lb) return;
    lb.classList.remove('open');
    document.body.style.overflow = '';
  }
  function navLb(d) {
    if (!lbItems.length) return;
    lbIdx = (lbIdx + d + lbItems.length) % lbItems.length;
    showLb();
  }
  function showLb() {
    var it = lbItems[lbIdx];
    if (!it) return;
    lbImg.src = it.full;
    lbImg.alt = it.name || '';
    var cap = it.name || '';
    if (it.info) cap += ' — ' + it.info;
    lbCaption.textContent = cap;
  }
  document.addEventListener('keydown', function (e) {
    if (!lb || !lb.classList.contains('open')) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') navLb(-1);
    else if (e.key === 'ArrowRight') navLb(1);
  });
  document.addEventListener('click', function (e) {
    var el = e.target && e.target.closest ? e.target.closest('[data-lb-full]') : null;
    if (!el) return;
    var imgs = Array.prototype.slice.call(document.querySelectorAll('[data-lb-full]'));
    lbItems = imgs.map(function (n) {
      return {
        full: n.getAttribute('data-lb-full'),
        name: n.getAttribute('data-lb-name') || '',
        info: n.getAttribute('data-lb-info') || ''
      };
    });
    var idx = imgs.indexOf(el);
    openLb(idx >= 0 ? idx : 0);
  });

  /* === Dimensions naturelles affichées dans .dim après load image === */
  function bindDims() {
    var imgs = document.querySelectorAll('img[data-display-dim]');
    imgs.forEach(function (img) {
      function set() {
        var card = img.closest('.media-card');
        if (!card) return;
        var el = card.querySelector('.dim');
        if (el && img.naturalWidth) el.textContent = img.naturalWidth + ' × ' + img.naturalHeight + ' px';
      }
      if (img.complete && img.naturalWidth) set();
      else img.addEventListener('load', set);
    });
  }
  if (document.readyState !== 'loading') bindDims();
  else document.addEventListener('DOMContentLoaded', bindDims);
})();
