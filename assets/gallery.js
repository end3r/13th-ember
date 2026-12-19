// The links also open the full photographs without JavaScript.
(() => {
  const links = Array.from(document.querySelectorAll('[data-plate]'));
  const viewer = document.querySelector('.viewer');
  if (!viewer || !viewer.showModal) return;
  const image = viewer.querySelector('img');
  const count = viewer.querySelector('.counter');
  let current = 0;
  function show(index) {
    current = (index + links.length) % links.length;
    image.src = links[current].href;
    image.alt = links[current].querySelector('img').alt;
    count.textContent = (current + 1) + ' / ' + links.length;
  }
  links.forEach((link, index) => link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    show(index);
    viewer.showModal();
  }));
  viewer.querySelector('[data-close]').onclick = () => viewer.close();
  viewer.querySelector('[data-prev]').onclick = () => show(current - 1);
  viewer.querySelector('[data-next]').onclick = () => show(current + 1);
  viewer.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(current - 1);
    if (event.key === 'ArrowRight') show(current + 1);
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
  let x = 0;
  image.addEventListener('touchstart', event => { x = event.touches[0].clientX; }, {passive:true});
  image.addEventListener('touchend', event => {
    const dx = event.changedTouches[0].clientX - x;
    if (Math.abs(dx) > 55) show(current - Math.sign(dx));
  });
})();
