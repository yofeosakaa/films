// films.yusufisworking.com — simple white draft. All content comes from data.js.
(function () {
  var S = window.SITE, $ = function (id) { return document.getElementById(id); };
  var esc = function (s) { return String(s || '').replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

  // "OCT 2026" -> "Oct 2026"
  var niceDate = function (d) { return (d || '').replace(/\b([A-Z])([A-Z]+)\b/g, function (m, a, b) { return a + b.toLowerCase(); }); };
  // long one-word titles get a break point (TOWARDS / ENLIGHTENMENT)
  var niceTitle = function (f) { return f.title_break ? esc(f.title_break) + '<wbr>' + esc(f.title.slice(f.title_break.length)) : esc(f.title); };
  var ytId = function (u) { var m = /(?:youtu\.be\/|v=|embed\/)([\w-]{11})/.exec(u || ''); return m ? m[1] : ''; };

  // showreel
  var reel = $('reel');
  reel.poster = S.showreel.poster;
  reel.src = S.showreel.video;

  $('roles').textContent = S.roles.replace(/\s*·\s*/g, ' · ');

  // laurels
  $('laurels').innerHTML = S.laurels.map(function (l) {
    return '<img src="' + l.src + '" alt="' + esc(l.alt) + '" title="' + esc(l.alt) + '" loading="lazy">';
  }).join('');

  // On a computer (mouse) a poster opens the film on YouTube in a new tab.
  // On a phone/tablet (touch) it turns into the YouTube player right there.
  var isPC = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (isPC) document.documentElement.classList.add('pc');

  function frame(item, label) {
    var id = ytId(item.video);
    return '<a class="frame play" href="https://www.youtube.com/watch?v=' + id + '" target="_blank" rel="noopener" data-yt="' + id + '" data-cur="Watch ↗" aria-label="Watch ' + esc(item.title) + '">' +
      '<img src="' + item.poster + '" alt="' + esc(item.title) + '" loading="lazy">' +
      '<span>▶ ' + label + '</span></a>';
  }

  $('filmList').innerHTML = S.films.map(function (f) {
    return '<article class="film">' + frame(f, 'Play · ' + f.runtime) +
      '<h3>' + niceTitle(f) + '</h3>' +
      '<p class="meta muted">' + niceDate(f.date) + ' · ' + f.runtime + '</p>' +
      '<p class="syn">' + esc(f.synopsis) + '</p>' +
      '<p class="credit muted">' + esc(f.credit) + '</p></article>';
  }).join('');

  $('expList').innerHTML = S.experimental.map(function (e) {
    return '<article>' + frame(e, e.runtime) + '<h3 class="muted">' + esc(e.title) + ' · ' + e.runtime + '</h3></article>';
  }).join('');

  // stills open in a simple viewer; posters open the poster window (below)
  var sets = {
    stills: S.gallery.map(function (g) { return { src: g.src, cap: g.alt }; })
  };
  $('posterList').innerHTML = S.posters.map(function (p, i) {
    return '<button data-act="pk" data-i="' + i + '" data-cur="Open"><img src="' + p.src + '" alt="' + esc(p.alt) + '" loading="lazy"></button>';
  }).join('');

  /* ── Sounds: tiny original chip blips (pulse waves), only after the visitor clicks ── */
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var Snd = (function () {
    var ac = null, waves = {}, lastAt = {};
    var N = { E5: 659.3, G5: 784, B5: 987.8, E6: 1318.5, G6: 1568, A6: 1760, B6: 1975.5, C6: 1046.5, E7: 2637 };
    // name: [notes, seconds per note, duty, gain]
    var SFX = {
      text:  [['A6'], .016, .5, .022],                 // a few letters print
      tick:  [['G6'], .024, .125, .035],               // pointer moves onto a button
      key:   [['C6', 'E6'], .03, .25, .05],            // next / prev
      open:  [['E6', 'G6', 'B6', 'E7'], .032, .125, .045],
      close: [['B6', 'G6', 'E6'], .03, .125, .04],
      select:[['G5', 'B5', 'E6'], .045, .5, .05]       // watch film
    };
    function ctx() {
      if (!ac) { var A = window.AudioContext || window.webkitAudioContext; if (!A) return null; ac = new A(); }
      if (ac.state === 'suspended') ac.resume();
      return ac;
    }
    function pulse(a, duty) {
      if (waves[duty]) return waves[duty];
      var n = 32, re = new Float32Array(n), im = new Float32Array(n);
      for (var k = 1; k < n; k++) re[k] = 2 / (k * Math.PI) * Math.sin(k * Math.PI * duty);
      return (waves[duty] = a.createPeriodicWave(re, im));
    }
    function tone(a, t, f, d, duty, g) {
      var o = a.createOscillator(), v = a.createGain();
      o.setPeriodicWave(pulse(a, duty)); o.frequency.setValueAtTime(f, t);
      v.gain.setValueAtTime(g, t); v.gain.setValueAtTime(g, t + d * .8); v.gain.linearRampToValueAtTime(0, t + d);
      o.connect(v); v.connect(a.destination); o.start(t); o.stop(t + d + .01);
    }
    return function (type) {
      var now = performance.now(); if (now - (lastAt[type] || 0) < 28) return; lastAt[type] = now;
      var a = ctx(), s = SFX[type]; if (!a || !s) return;
      try { var t = a.currentTime + .005; s[0].forEach(function (n, i) { tone(a, t + i * s[1], N[n], s[1] * .95, s[2], s[3]); }); } catch (e) {}
    };
  })();

  /* ── Poster window: poster + details, the synopsis types out with text blips. Click the text to skip. ── */
  var pk = $('pk'), pkIdx = 0, typer = null, pkText = '', pkLastFocus = null;
  var director = function (f) { return (f.credit || '').split('—').pop().trim() || 'Syed Abdullah Yusuf'; };
  var pad2 = function (n) { return (n < 10 ? '0' : '') + n; };
  function typeOut(txt) {
    clearInterval(typer); pkText = txt;
    var shown = $('pkShown'), rest = $('pkRest'), arrow = pk.querySelector('.pk-arrow');
    arrow.classList.remove('on');
    if (reduced) { finishType(); return; }
    var i = 0;
    shown.textContent = ''; rest.textContent = txt;   // the hidden rest keeps the box from growing
    typer = setInterval(function () {
      i = Math.min(txt.length, i + 3);
      shown.textContent = txt.slice(0, i); rest.textContent = txt.slice(i);
      if (i % 9 < 3) Snd('text');
      if (i >= txt.length) { clearInterval(typer); arrow.classList.add('on'); }
    }, 28);
  }
  function finishType() {
    clearInterval(typer);
    $('pkShown').textContent = pkText; $('pkRest').textContent = '';
    pk.querySelector('.pk-arrow').classList.add('on');
  }
  function pkShow(i, swap) {
    var list = S.posters;
    pkIdx = (i + list.length) % list.length;
    var p = list[pkIdx], f = S.films[p.film];
    if (swap) { var w = $('pkWin'); w.classList.remove('swap'); void w.offsetWidth; w.classList.add('swap'); }
    $('pkImg').src = p.src; $('pkImg').alt = p.alt;
    $('pkNo').textContent = 'No. ' + pad2(p.film + 1);
    $('pkTitle').innerHTML = niceTitle(f);
    var row = function (k, v) { return '<div><dt>' + k + '</dt><dd>' + esc(v) + '</dd></div>'; };
    $('pkData').innerHTML = row('Date', niceDate(f.date)) + row('Runtime', f.runtime) + row('Director', director(f));
    $('pkWatch').href = 'https://www.youtube.com/watch?v=' + ytId(f.video);
    typeOut(f.synopsis);
  }
  function pkOpen(i, from) {
    pkLastFocus = from;
    pkShow(i, false);
    var w = $('pkWin'); w.classList.remove('swap'); void w.offsetWidth;
    pk.hidden = false; document.body.style.overflow = 'hidden';
    Snd('open');
    $('pkWatch').focus({ preventScroll: true });
  }
  function pkClose() {
    if (pk.hidden) return;
    clearInterval(typer); Snd('close');
    pk.hidden = true; document.body.style.overflow = '';
    if (pkLastFocus) pkLastFocus.focus({ preventScroll: true });
  }
  $('pkDlg').addEventListener('click', finishType);
  $('pkWatch').addEventListener('click', function () { Snd('select'); });
  [].forEach.call(pk.querySelectorAll('.pk-btn'), function (b) { b.addEventListener('mouseenter', function () { Snd('tick'); }); });
  pk.addEventListener('click', function (e) { if (e.target === pk) pkClose(); });
  $('stillList').innerHTML = S.gallery.map(function (g, i) {
    return '<button data-act="lb" data-set="stills" data-i="' + i + '" data-cur="View"><img src="' + g.src + '" alt="' + esc(g.alt) + '" loading="lazy"></button>';
  }).join('');

  // contact
  $('mail').textContent = S.email;
  $('mail').href = 'mailto:' + S.email;
  $('ig').href = S.instagram;
  $('editLink').href = S.editingSite;
  $('year').textContent = new Date().getFullYear();

  // viewer
  var lb = $('lb'), cur = null, idx = 0;
  function show() { var it = sets[cur][idx]; $('lbImg').src = it.src; $('lbCap').textContent = it.cap; }
  function openLb(set, i) { cur = set; idx = i; show(); lb.hidden = false; document.body.style.overflow = 'hidden'; }
  function closeLb() { lb.hidden = true; document.body.style.overflow = ''; $('lbImg').src = ''; }
  function step(d) { var n = sets[cur].length; idx = (idx + d + n) % n; show(); }

  // only one film plays at a time
  var playing = null;
  function stopPlaying() {
    if (!playing) return;
    playing.el.innerHTML = playing.html;
    playing.el.classList.add('play');
    playing = null;
  }

  document.addEventListener('click', function (e) {
    var p = e.target.closest('.play[data-yt]');
    if (p) {
      var id = p.getAttribute('data-yt');
      if (!id || isPC) return; // PC: the link opens YouTube in a new tab
      e.preventDefault();
      stopPlaying();
      playing = { el: p, html: p.innerHTML };
      p.classList.remove('play');
      p.innerHTML = '<iframe src="https://www.youtube-nocookie.com/embed/' + id +
        '?autoplay=1&rel=0&playsinline=1" title="' + esc(p.getAttribute('aria-label')) +
        '" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
      return;
    }
    var a = e.target.closest('[data-act]');
    if (!a) { if (!lb.hidden && e.target === lb) closeLb(); return; }
    var act = a.getAttribute('data-act');
    if (act === 'pk') pkOpen(+a.getAttribute('data-i'), a);
    else if (act === 'pk-close') pkClose();
    else if (act === 'pk-prev') { Snd('key'); pkShow(pkIdx - 1, true); }
    else if (act === 'pk-next') { Snd('key'); pkShow(pkIdx + 1, true); }
    else if (act === 'lb') openLb(a.getAttribute('data-set'), +a.getAttribute('data-i'));
    else if (act === 'lb-close') closeLb();
    else if (act === 'lb-prev') step(-1);
    else if (act === 'lb-next') step(1);
  });

  /* ── Cursor (computers only): a dot plus a ring that trails behind it.
     Over films / posters / stills the ring grows into a label ("Watch ↗", "Open", "View")
     and the picture drifts gently against the pointer. Small buttons lean toward the pointer. ── */
  if (isPC) {
    var cur = document.createElement('div');
    cur.className = 'cur'; cur.setAttribute('aria-hidden', 'true');
    cur.innerHTML = '<i class="cur-ring"><span class="cur-label"></span></i><i class="cur-dot"></i>';
    document.body.appendChild(cur);
    document.documentElement.classList.add('cur-on');
    var ring = cur.firstChild, dot = cur.lastChild, label = ring.firstChild;
    var mx = -100, my = -100, rx = -100, ry = -100, seen = false, magnet = null, media = null;
    var ease = reduced ? 1 : 0.2;
    var MAGNETS = '.nav a, .pk-btn, .pk-x, .lb-x, .contact a, .brand';

    function release() {
      if (magnet) { magnet.style.transform = ''; magnet = null; }
      if (media) { media.style.removeProperty('--mx'); media.style.removeProperty('--my'); media = null; }
    }
    document.addEventListener('mousemove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (!seen) { seen = true; rx = mx; ry = my; cur.classList.add('on'); }
      dot.style.transform = 'translate(' + mx + 'px,' + my + 'px)';

      var t = e.target.closest ? e.target : null;
      var m = t && t.closest('[data-cur]');
      var link = t && t.closest('a, button, [data-act]');
      cur.classList.toggle('media', !!m);
      cur.classList.toggle('link', !m && !!link);
      if (m) label.textContent = m.getAttribute('data-cur');

      // picture drifts against the pointer
      if (m !== media) { release(); }
      if (m && !reduced) {
        media = m;
        var b = m.getBoundingClientRect();
        m.style.setProperty('--mx', ((mx - b.left) / b.width - .5).toFixed(3));
        m.style.setProperty('--my', ((my - b.top) / b.height - .5).toFixed(3));
      }
      // small buttons lean toward the pointer
      var g = t && t.closest(MAGNETS);
      if (g !== magnet && magnet) { magnet.style.transform = ''; }
      magnet = g || null;
      if (g && !reduced) {
        var r = g.getBoundingClientRect();
        g.style.transform = 'translate(' + ((mx - r.left - r.width / 2) * .22).toFixed(1) + 'px,' + ((my - r.top - r.height / 2) * .3).toFixed(1) + 'px)';
      }
    }, { passive: true });
    document.addEventListener('mousedown', function () { cur.classList.add('down'); });
    document.addEventListener('mouseup', function () { cur.classList.remove('down'); });
    document.addEventListener('mouseleave', function () { cur.classList.remove('on'); seen = false; release(); });
    window.addEventListener('blur', function () { cur.classList.remove('down'); });

    (function loop() {
      rx += (mx - rx) * ease; ry += (my - ry) * ease;
      ring.style.transform = 'translate(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px)';
      requestAnimationFrame(loop);
    })();
  }

  document.addEventListener('keydown', function (e) {
    if (!pk.hidden) {
      if (e.key === 'Escape') pkClose();
      else if (e.key === 'ArrowLeft') { Snd('key'); pkShow(pkIdx - 1, true); }
      else if (e.key === 'ArrowRight') { Snd('key'); pkShow(pkIdx + 1, true); }
      return;
    }
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLb();
    else if (e.key === 'ArrowLeft') step(-1);
    else if (e.key === 'ArrowRight') step(1);
  });
})();
