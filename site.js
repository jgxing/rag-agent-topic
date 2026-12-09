(function () {
  var btn = document.getElementById('navToggle');
  var nav = document.getElementById('sidebar');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();
