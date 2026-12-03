(() => {
  const section = document.querySelector('#premiacion');
  if (!section) return;
  const reader = section.querySelector('.award-reader');
  const pages = reader.querySelector('.award-pages');
  const slides = [...pages.querySelectorAll('.award-leaf')];
  const controls = reader.querySelector('.award-controls');
  const [prev, next] = controls.querySelectorAll('[data-award-step]');
  const status = controls.querySelector('output');
  let active = 0;

  function render(index) {
    active = index;
    status.textContent = `${active + 1} de ${slides.length}`;
    prev.disabled = active === 0;
    next.disabled = active === slides.length - 1;
  }

  function show(index, behavior = 'auto') {
    const target = Math.max(0, Math.min(index, slides.length - 1));
    pages.scrollTo({left: target * pages.clientWidth, behavior});
    render(target);
  }

  controls.hidden = false;
  render(active);
  prev.addEventListener('click', () => show(active - 1));
  next.addEventListener('click', () => show(active + 1));
  pages.addEventListener('scroll', () => {
    if (pages.clientWidth) render(Math.max(0, Math.min(slides.length - 1, Math.round(pages.scrollLeft / pages.clientWidth))));
  }, {passive: true});
  pages.addEventListener('keydown', event => {
    const index = {ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: slides.length - 1}[event.key];
    if (index === undefined) return;
    event.preventDefault();
    show(index);
  });
  section.querySelectorAll('[data-award-go]').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      show(Number(link.dataset.awardGo) - 1);
      document.getElementById('presentacion-premiacion').scrollIntoView({block: 'start'});
      pages.focus({preventScroll: true});
    });
  });
})();
