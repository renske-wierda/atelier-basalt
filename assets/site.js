const menu = document.querySelector('.menu');
const nav = document.querySelector('.links');

function toggleMenu(open) {
  if (!menu || !nav) return;
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Sluiten ×' : 'Menu ☰';
}

menu?.addEventListener('click', () => toggleMenu(!nav?.classList.contains('open')));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav?.classList.contains('open')) {
    toggleMenu(false);
    menu?.focus();
  }
});

const tiles = [...document.querySelectorAll('.tile')];
const viewer = document.querySelector('#viewer');

if (tiles.length && viewer) {
  let index = 0;
  let trigger;
  const photo = viewer.querySelector('img');
  const label = viewer.querySelector('.viewer-label');

  function render() {
    const tile = tiles[index];
    photo.src = tile.dataset.full;
    photo.alt = tile.querySelector('img').alt;
    label.textContent = `${index + 1} / ${tiles.length} · ${tile.dataset.caption || photo.alt}`;
  }

  function step(direction) {
    index = (index + direction + tiles.length) % tiles.length;
    render();
  }

  tiles.forEach((tile, position) => {
    tile.addEventListener('click', () => {
      index = position;
      trigger = tile;
      render();
      viewer.showModal();
      document.body.classList.add('viewer-open');
    });
  });

  viewer.querySelector('[data-prev]').addEventListener('click', () => step(-1));
  viewer.querySelector('[data-next]').addEventListener('click', () => step(1));
  viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close());
  viewer.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      step(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  viewer.addEventListener('click', (event) => {
    if (event.target === viewer) viewer.close();
  });
  viewer.addEventListener('close', () => {
    document.body.classList.remove('viewer-open');
    trigger?.focus();
  });
}
