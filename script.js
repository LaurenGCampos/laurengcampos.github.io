const slider = document.querySelector('.service-slider');
const slides = [...document.querySelectorAll('.service-slide')];
const counter = document.querySelector('.service-counter');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

if (slider && slides.length && counter) {
  const currentIndex = () => Math.min(slides.length - 1, Math.max(0, Math.round(slider.scrollLeft / slider.clientWidth)));
  const updateCounter = () => { counter.textContent = `${currentIndex() + 1} de ${slides.length}`; };
  const goTo = (index) => {
    const next = Math.min(slides.length - 1, Math.max(0, index));
    slider.scrollTo({ left: slides[next].offsetLeft - slides[0].offsetLeft, behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  };

  document.querySelector('.service-prev')?.addEventListener('click', () => goTo(currentIndex() - 1));
  document.querySelector('.service-next')?.addEventListener('click', () => goTo(currentIndex() + 1));
  slider.addEventListener('scroll', updateCounter, { passive: true });
  slider.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      goTo(currentIndex() + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
}

const dockLinks = [...document.querySelectorAll('.dock-nav a')];
const dockSections = dockLinks.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);

if (dockSections.length) {
  const observer = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!visible) return;
    dockLinks.forEach((link) => {
      const active = link.getAttribute('href') === `#${visible.target.id}`;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }, { rootMargin: '-20% 0px -45% 0px', threshold: [0, .25, .5, .75] });
  dockSections.forEach((section) => observer.observe(section));
}
