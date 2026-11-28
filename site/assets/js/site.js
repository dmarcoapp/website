// DMARCo website: copy buttons and the hero's ASCII field. No tracking, no
// requests to anyone.

(function () {
  'use strict';

  // ---- Copy buttons: <button data-copy="id-of-element-to-copy">

  document.querySelectorAll('button[data-copy]').forEach(function (button) {
    var label = button.textContent;
    var timer;
    button.addEventListener('click', function () {
      var source = document.getElementById(button.getAttribute('data-copy'));
      if (!source || !navigator.clipboard) return;
      navigator.clipboard.writeText(source.textContent.trim()).then(function () {
        button.textContent = 'Copied';
        clearTimeout(timer);
        timer = setTimeout(function () { button.textContent = label; }, 1800);
      });
    });
  });

  // ---- Hero background: a few travelling waves and a ripple from the centre,
  // drawn in characters, with the peaks picked out in orange.

  var field = document.querySelector('[data-ascii]');
  if (!field) return;
  var base = field.querySelector('.ascii-base');
  var glow = field.querySelector('.ascii-glow');
  var COLS = 210;
  var ROWS = 44;
  var RAMP = ' .,:;-=+*#%';
  var frame = 0;

  function draw() {
    var t = frame * 0.05;
    var cx = COLS / 2;
    var cy = ROWS * 0.45;
    var a = [];
    var g = [];
    for (var y = 0; y < ROWS; y++) {
      var rowA = '';
      var rowG = '';
      for (var x = 0; x < COLS; x++) {
        var dx = (x - cx) * 0.5;
        var dy = y - cy;
        var r = Math.sqrt(dx * dx + dy * dy);
        var v = Math.sin(x * 0.07 + t) +
          Math.sin(y * 0.19 - t * 0.8) +
          Math.sin((x * 0.5 + y) * 0.09 + t * 0.6) +
          Math.sin(r * 0.32 - t * 1.6);
        v = (v + 4) / 8;
        rowA += RAMP[Math.min(RAMP.length - 1, Math.floor(v * RAMP.length))];
        rowG += v > 0.86 ? (v > 0.93 ? '#' : '*') : ' ';
      }
      a.push(rowA);
      g.push(rowG);
    }
    base.textContent = a.join('\n');
    glow.textContent = g.join('\n');
  }

  draw();

  var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
  if (still && still.matches) return;

  // Animate only while the hero is on screen and the tab is visible.
  var visible = true;
  var timer = null;
  function tick() { frame += 1; draw(); }
  function update() {
    var run = visible && !document.hidden;
    if (run && !timer) timer = setInterval(tick, 80);
    if (!run && timer) { clearInterval(timer); timer = null; }
  }
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entries) {
      visible = entries[0].isIntersecting;
      update();
    }).observe(field);
  }
  document.addEventListener('visibilitychange', update);
  update();
})();
