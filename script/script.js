
  // ── Sticky nav shadow
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 24);
  }, { passive: true });

  // ── Hamburger
  const hbg = document.getElementById('hbg');
  const mobNav = document.getElementById('mobNav');
  let open = false;
  hbg.addEventListener('click', () => {
    open = !open;
    mobNav.classList.toggle('open', open);
  });
  function closeM() { open = false; mobNav.classList.remove('open'); }

  // ── Scroll-reveal via IntersectionObserver
  const els = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('vis');
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });
  els.forEach(el => io.observe(el));

  // ── Smooth scroll (offset for fixed nav)
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function(e) {
      const t = document.querySelector(this.getAttribute('href'));
      if (t) {
        e.preventDefault();
        window.scrollTo({ top: t.getBoundingClientRect().top + scrollY - 72, behavior: 'smooth' });
      }
    });
  });
