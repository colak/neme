document.addEventListener("DOMContentLoaded", () => {
  const carousel = document.querySelector(".carousel");
  if (!carousel) return;

  const items = Array.from(carousel.querySelectorAll("li"));
  if (items.length === 0) return void console.error("Carousel items not found");

  let currentIndex = 0,
    touchStartX = 0,
    intervalId = null,
    isHovered = false,
    isTouching = false;

  function updateSlides() {
    items.forEach((item, index) => {
      const isActive = index === currentIndex;
      item.classList.toggle("active", isActive);
      item.classList.toggle("inactive", !isActive);
      
      // Use 'inert' instead of 'aria-hidden'
      item.inert = !isActive;
    });
  }

  function moveSlide(step, isAuto = false) {
    if (isAuto && (isHovered || isTouching)) return;
    currentIndex = (currentIndex + step + items.length) % items.length;
    updateSlides();
  }

  function nextSlide(isAuto = false) {
    moveSlide(1, isAuto);
  }

  function prevSlide() {
    moveSlide(-1, false);
  }

  function startAutoplay() {
    clearInterval(intervalId);
    intervalId = setInterval(() => {
      nextSlide(true);
    }, 4500);
  }

  updateSlides();

  const slides = document.querySelector(".slides");
  if (slides) {
    slides.addEventListener("mouseenter", function () {
      isHovered = true;
      clearInterval(intervalId);
    });

    slides.addEventListener("mouseleave", function () {
      isHovered = false;
      startAutoplay();
    });

    slides.addEventListener("click", (e) => {
      if (e.pointerType === "touch") return;
      const rect = carousel.getBoundingClientRect();
      e.clientX - rect.left < rect.width / 2 ? prevSlide() : nextSlide(false);
    });

    slides.addEventListener(
      "touchstart",
      (e) => {
        isTouching = true;
        clearInterval(intervalId);
        touchStartX = e.changedTouches[0].clientX;
      },
      { passive: true }
    );

    slides.addEventListener(
      "touchend",
      (e) => {
        const touchEndX = e.changedTouches[0].clientX;
        const diff = touchEndX - touchStartX;
        isTouching = false;
        if (diff > 50) prevSlide();
        else if (diff < -50) nextSlide(false);
        else {
          const rect = carousel.getBoundingClientRect();
          touchEndX - rect.left < rect.width / 2 ? prevSlide() : nextSlide(false);
        }
        startAutoplay();
      },
      { passive: true }
    );
  }

  document.addEventListener("keydown", (e) => {
    if (e.target.closest?.(".slides") || document.activeElement?.closest?.(".slides")) {
      if (e.key === "ArrowLeft") prevSlide();
      else if (e.key === "ArrowRight") nextSlide(false);
    }
  });

  startAutoplay();
});
