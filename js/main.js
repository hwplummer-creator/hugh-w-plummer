// Hugh W Plummer portfolio
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;
  var root = document.documentElement;
  var body = document.body;

  // Mobile menu
  var btn = document.getElementById('menu-btn');
  var nav = document.getElementById('nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && nav.classList.contains('open')) btn.click();
    });
  }

  // Header border + scroll progress
  var header = document.getElementById('header');
  var progress = document.getElementById('progress');
  function onScroll() {
    header.classList.toggle('scrolled', window.scrollY > 8);
    var max = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.setProperty('--p', max > 0 ? (window.scrollY / max).toFixed(4) : 0);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Header + progress bar take on the colors of the section directly beneath the header.
  // Each project band keeps its own solid background, so text is always readable.
  var projects = [].slice.call(document.querySelectorAll('.project'));
  if ('IntersectionObserver' in window) {
    root.classList.add('morph');
    var props = ['--page-bg', '--page-fg', '--page-accent', '--page-on-accent'];
    var srcs = ['--bg', '--fg', '--accent', '--on-accent'];
    var targets = [header, progress];
    var active;
    var setTheme = function (el) {
      if (el === active) return;
      active = el;
      var s = el ? getComputedStyle(el) : null;
      targets.forEach(function (t) {
        props.forEach(function (p, i) {
          if (s) t.style.setProperty(p, s.getPropertyValue(srcs[i]).trim());
          else t.style.removeProperty(p);
        });
      });
    };
    var under = new Set();
    var headerWatch;
    var watchHeader = function () {
      if (headerWatch) headerWatch.disconnect();
      var h = header.offsetHeight;
      headerWatch = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { e.isIntersecting ? under.add(e.target) : under.delete(e.target); });
        setTheme(under.size ? Array.from(under)[under.size - 1] : null);
      }, { rootMargin: '-' + h + 'px 0px -' + Math.max(0, window.innerHeight - h - 2) + 'px 0px' });
      projects.forEach(function (p) { headerWatch.observe(p); });
    };
    watchHeader();
    window.addEventListener('resize', function () { under.clear(); watchHeader(); });

    var revealWatch = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('seen'); revealWatch.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    projects.forEach(function (p) { revealWatch.observe(p); });
  }

  // Browser previews scroll themselves on hover; any manual scroll takes over
  document.querySelectorAll('.browser-screen').forEach(function (screen) {
    if (reduce || !fine) return;
    var raf = null, last = 0, wait = null;
    function step(t) {
      if (!last) last = t;
      var dt = Math.min(48, t - last); last = t;
      var max = screen.scrollHeight - screen.clientHeight;
      if (screen.scrollTop >= max - 1) { stop(); wait = setTimeout(function () { screen.scrollTo({ top: 0, behavior: 'smooth' }); }, 1200); return; }
      screen.scrollTop += dt * 0.32;
      raf = requestAnimationFrame(step);
    }
    function start() { stop(); wait = setTimeout(function () { last = 0; raf = requestAnimationFrame(step); }, 350); }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = null; clearTimeout(wait); }
    screen.addEventListener('mouseenter', start);
    screen.addEventListener('mouseleave', stop);
    screen.addEventListener('wheel', stop, { passive: true });
  });

  // Devices tilt toward the cursor; the phone floats a little further
  if (fine && !reduce) {
    document.querySelectorAll('.devices').forEach(function (fig) {
      var stage = fig.querySelector('.device-stage');
      var phone = fig.querySelector('.phone');
      fig.addEventListener('mousemove', function (e) {
        var r = fig.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5;
        var y = (e.clientY - r.top) / r.height - 0.5;
        stage.style.setProperty('--ry', (x * 7).toFixed(2) + 'deg');
        stage.style.setProperty('--rx', (-y * 5).toFixed(2) + 'deg');
        phone.style.setProperty('--px', (x * 14).toFixed(1) + 'px');
        phone.style.setProperty('--py', (y * 14).toFixed(1) + 'px');
      });
      fig.addEventListener('mouseleave', function () {
        ['--rx', '--ry'].forEach(function (p) { stage.style.removeProperty(p); });
        ['--px', '--py'].forEach(function (p) { phone.style.removeProperty(p); });
      });
    });

    // Contact spotlight follows the cursor
    var contact = document.querySelector('.contact');
    var spot = contact.querySelector('.spot');
    contact.addEventListener('mousemove', function (e) {
      var r = contact.getBoundingClientRect();
      spot.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100).toFixed(1) + '%');
      spot.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100).toFixed(1) + '%');
    });
  }

  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();
