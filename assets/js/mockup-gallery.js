(() => {
  const gallery = document.querySelector('#mockups.mockup-gallery');
  if (!gallery) return;
  const image = gallery.querySelector('#mockupImage');
  const counter = gallery.querySelector('#mockupCounter');
  const thumbs = Array.from(gallery.querySelectorAll('[data-mockup-index]'));
  let current = 0;
  const pad = n => String(n).padStart(2, '0');
  function show(index) {
    current = (index + thumbs.length) % thumbs.length;
    const selected = thumbs[current];
    const photo = selected.querySelector('img');
    image.src = photo.getAttribute('src');
    image.alt = photo.alt;
    counter.textContent = `${pad(current + 1)} / ${pad(thumbs.length)} — ${selected.dataset.caption.split(' / ').slice(1).join(' / ')}`;
    thumbs.forEach((thumb, i) => {
      thumb.classList.toggle('active', i === current);
      thumb.setAttribute('aria-pressed', String(i === current));
    });
    const strip = selected.parentElement;
    if (selected.getBoundingClientRect().left < strip.getBoundingClientRect().left || selected.getBoundingClientRect().right > strip.getBoundingClientRect().right) {
      const delta = selected.getBoundingClientRect().left - strip.getBoundingClientRect().left;
      strip.scrollLeft += delta - (strip.clientWidth - selected.offsetWidth) / 2;
    }
  }
  thumbs.forEach((thumb, i) => thumb.addEventListener('click', () => show(i)));
  gallery.querySelector('#mockupPrev').addEventListener('click', () => show(current - 1));
  gallery.querySelector('#mockupNext').addEventListener('click', () => show(current + 1));
  gallery.addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
})();
