// SERVICE CAROUSEL

const carousel = document.querySelector("[data-carousel]");

if (carousel) {
  const track = carousel.querySelector("[data-carousel-track]");
  const slides = Array.from(carousel.querySelectorAll(".service-slide"));
  const dots = Array.from(carousel.querySelectorAll("[data-carousel-dot]"));
  const status = carousel.querySelector("[data-carousel-status]");
  const previous = carousel.querySelector("[data-carousel-prev]");
  const next = carousel.querySelector("[data-carousel-next]");
  let activeIndex = 0;

  const showSlide = (index) => {
    activeIndex = (index + slides.length) % slides.length;
    track.style.transform = `translateX(-${activeIndex * (100 / slides.length)}%)`;

    slides.forEach((slide, slideIndex) => {
      const isInactive = slideIndex !== activeIndex;
      slide.hidden = false;
      slide.inert = isInactive;
      slide.setAttribute("aria-hidden", String(isInactive));
    });

    dots.forEach((dot, dotIndex) => {
      const isActive = dotIndex === activeIndex;
      dot.classList.toggle("is-active", isActive);
      if (isActive) {
        dot.setAttribute("aria-current", "true");
      } else {
        dot.removeAttribute("aria-current");
      }
    });

    if (status) {
      status.innerHTML = `${String(activeIndex + 1).padStart(2, "0")} <span>/</span> ${String(slides.length).padStart(2, "0")}`;
    }
  };

  previous?.addEventListener("click", () => showSlide(activeIndex - 1));
  next?.addEventListener("click", () => showSlide(activeIndex + 1));
  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const index = Number(dot.dataset.carouselDot);
      if (Number.isInteger(index) && index >= 0 && index < slides.length) {
        showSlide(index);
      }
    });
  });

  carousel.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showSlide(activeIndex - 1);
    if (event.key === "ArrowRight") showSlide(activeIndex + 1);
  });
}
