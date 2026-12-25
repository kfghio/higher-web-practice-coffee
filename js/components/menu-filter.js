document.querySelectorAll('.menu').forEach((menu) => {
  const filters = Array.from(menu.querySelectorAll('.menu__filter'));
  const categories = Array.from(menu.querySelectorAll('.menu__category'));
  const anchors = menu.querySelectorAll('.menu__anchor');
  const emptyMessage = menu.querySelector('.menu__empty');
  let activeFilter = 'all';
  const desktopMedia = window.matchMedia('(min-width: 1280px)');

  desktopMedia.addEventListener('change', () => {
    applyFilter('all');
  });

  function applyFilter(filter) {
    activeFilter = filter;
    let visibleCount = 0;

    categories.forEach((category) => {
      const cards = Array.from(category.querySelectorAll('.card'));
      cards.forEach((card) => {
        const matches = filter === 'all' || card.dataset.kind === filter;
        card.hidden = !matches;
        if (matches) {
          visibleCount += 1;
        }
      });
      category.hidden = cards.every((card) => card.hidden);
    });

    filters.forEach((button) => {
      if (button.dataset.filter !== 'all') {
        button.classList.toggle('menu__filter--active', button.dataset.filter === filter);
        button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
      }
    });

    emptyMessage.hidden = visibleCount > 0;
  }

  filters.forEach((button) => {
    button.addEventListener('click', () => {
      const filter = button.dataset.filter;
      applyFilter(activeFilter === filter ? 'all' : filter);
    });
  });

  anchors.forEach((anchor) => {
    anchor.addEventListener('click', () => {
      const category = document.getElementById(anchor.hash.slice(1));
      if (category.hidden) {
        applyFilter('all');
      }
    });
  });
});
