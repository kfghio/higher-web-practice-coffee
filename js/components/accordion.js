document.querySelectorAll('.accordion').forEach((accordion) => {
  const buttons = Array.from(accordion.querySelectorAll('.accordion__button'));

  function setPanelState(button, panel, isExpanded) {
    button.classList.toggle('accordion__button--expanded', isExpanded);
    button.setAttribute('aria-expanded', String(isExpanded));
    panel.classList.toggle('accordion__panel--open', isExpanded);
    panel.setAttribute('aria-hidden', String(!isExpanded));
    panel.inert = !isExpanded;
  }

  buttons.forEach((button) => {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const content = panel.querySelector('.accordion__content');

    function updatePanelHeight() {
      panel.style.setProperty('--panel-height', `${content.offsetHeight}px`);
    }

    updatePanelHeight();
    const observer = new ResizeObserver(updatePanelHeight);
    observer.observe(content);
    setPanelState(button, panel, button.getAttribute('aria-expanded') === 'true');

    button.addEventListener('click', () => {
      const isExpanded = button.getAttribute('aria-expanded') === 'true';
      setPanelState(button, panel, !isExpanded);
    });
  });

  accordion.addEventListener('keydown', (event) => {
    const index = buttons.indexOf(event.target);
    if (index === -1) {
      return;
    }

    let nextIndex;
    switch (event.key) {
      case 'ArrowDown':
        nextIndex = (index + 1) % buttons.length;
        break;
      case 'ArrowUp':
        nextIndex = (index - 1 + buttons.length) % buttons.length;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = buttons.length - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    buttons[nextIndex].focus();
  });
});
