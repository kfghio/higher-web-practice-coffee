document.querySelectorAll('.header').forEach((header) => {
  const toggle = header.querySelector('.header__toggle');
  const navigation = header.querySelector('.header__nav');
  const desktopMedia = window.matchMedia('(min-width: 704px)');

  function setMenuOpen(isOpen) {
    toggle.classList.toggle('header__toggle--open', isOpen);
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Закрыть меню' : 'Открыть меню');
    navigation.classList.toggle('header__nav--open', isOpen);
  }

  toggle.addEventListener('click', () => {
    setMenuOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('click', (event) => {
    if (!header.contains(event.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggle.focus();
    }
  });

  desktopMedia.addEventListener('change', () => {
    setMenuOpen(false);
  });
});
