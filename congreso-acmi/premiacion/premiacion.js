(() => {
  const section = document.querySelector('#premiacion');
  if (!section) return;
  const celebration = section.querySelector('[data-award-celebrate]');
  if (celebration && typeof celebration.animate === 'function') {
    const art = celebration.parentElement;
    const colors = ['#ffdb76', '#6fe4bc', '#fff4cb', '#92d0ff', '#f8a088'];
    celebration.hidden = false;
    celebration.addEventListener('click', () => {
      art.querySelectorAll('.award-confetti').forEach(piece => piece.remove());
      for (let i = 0; i < 25; i++) {
        const piece = document.createElement('span');
        piece.className = 'award-confetti';
        piece.setAttribute('aria-hidden', 'true');
        piece.style.backgroundColor = colors[i % colors.length];
        art.append(piece);
        const angle = i * 2 * Math.PI / 25;
        const distance = 56 + 13 * (i % 7);
        const x = Math.cos(angle) * distance;
        const y = Math.sin(angle) * distance;
        const burst = piece.animate([
          {transform: 'translate(0, 0) scale(.5)', opacity: 0},
          {transform: `translate(${x}px, ${y}px) rotate(100deg)`, opacity: 1, offset: .48},
          {transform: `translate(${x * 1.2}px, ${y + 100}px) rotate(260deg)`, opacity: 0}
        ], {duration: 720 + 35 * (i % 6), easing: 'ease-out'});
        burst.onfinish = () => piece.remove();
      }
    });
  }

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
