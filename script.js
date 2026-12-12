document.querySelectorAll('.copy-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var el = document.getElementById(btn.dataset.target);
    var text = el.textContent.trim();
    function done() {
      var old = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(function () { btn.textContent = old; }, 1400);
    }
    function fallback() {
      var r = document.createRange();
      r.selectNodeContents(el);
      var s = window.getSelection();
      s.removeAllRanges();
      s.addRange(r);
      btn.textContent = 'Selected';
      setTimeout(function () { btn.textContent = 'Copy'; }, 1400);
    }
    try {
      navigator.clipboard.writeText(text).then(done, fallback);
    } catch (e) {
      fallback();
    }
  });
});

(function () {
  var el = document.getElementById('typed');
  if (!el || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
  var roles = ['Software Developer', 'Problem Solver', 'AI Engineering Enthusiast', 'Web Development Enthusiast'];
  var ri = 0, ci = roles[0].length, erasing = true;
  function tick() {
    if (erasing) {
      ci--;
      el.textContent = roles[ri].slice(0, ci);
      if (ci <= 0) { erasing = false; ri = (ri + 1) % roles.length; setTimeout(tick, 350); return; }
      setTimeout(tick, 35);
    } else {
      ci++;
      el.textContent = roles[ri].slice(0, ci);
      if (ci >= roles[ri].length) { erasing = true; setTimeout(tick, 1700); return; }
      setTimeout(tick, 75);
    }
  }
  setTimeout(tick, 1800);
})();
