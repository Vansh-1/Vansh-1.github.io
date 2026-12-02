// Copy email button
(function () {
  var btn = document.querySelector('.copy');
  var status = document.querySelector('.copy-status');
  if (!btn || !status) return;

  btn.addEventListener('click', function () {
    var text = btn.getAttribute('data-copy');
    var done = function (msg) {
      status.textContent = msg;
      setTimeout(function () { status.textContent = ''; }, 2500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { done('Email copied'); },
        function () { done('Could not copy. Select the address and copy it by hand.'); }
      );
    } else {
      done('Could not copy. Select the address and copy it by hand.');
    }
  });
})();

// Mark the nav link of the section you are reading
(function () {
  if (!('IntersectionObserver' in window)) return;
  var links = {};
  document.querySelectorAll('.bar nav a').forEach(function (a) {
    links[a.getAttribute('href').slice(1)] = a;
  });
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      Object.keys(links).forEach(function (id) { links[id].removeAttribute('aria-current'); });
      var link = links[entry.target.id];
      if (link) link.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-35% 0px -60% 0px' });
  Object.keys(links).forEach(function (id) {
    var section = document.getElementById(id);
    if (section) observer.observe(section);
  });
})();
