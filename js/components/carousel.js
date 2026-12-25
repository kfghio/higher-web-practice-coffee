document.querySelectorAll('.carousel').forEach((carousel) => {
  const slides = Array.from(carousel.querySelectorAll('.carousel__slide'));
  const indicators = Array.from(carousel.querySelectorAll('.carousel__indicator'));
  const previousButton = carousel.querySelector('.carousel__arrow--prev');
  const nextButton = carousel.querySelector('.carousel__arrow--next');
  let currentIndex = 0;

  function showSlide(index) {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== currentIndex;
    });

    indicators.forEach((indicator, indicatorIndex) => {
      indicator.classList.toggle('carousel__indicator--current', indicatorIndex === currentIndex);
      indicator.setAttribute('aria-current', String(indicatorIndex === currentIndex));
    });
  }

  previousButton.addEventListener('click', () => {
    showSlide(currentIndex - 1);
  });

  nextButton.addEventListener('click', () => {
    showSlide(currentIndex + 1);
  });

  indicators.forEach((indicator, index) => {
    indicator.addEventListener('click', () => {
      showSlide(index);
    });
  });

  carousel.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showSlide(currentIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });

  showSlide(0);
});
