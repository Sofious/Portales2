const carousel = document.querySelector(".home-carousel");

if (carousel) {
    const slides = Array.from(carousel.querySelectorAll(".carousel-slide"));
    const dots = Array.from(carousel.querySelectorAll(".carousel-dot"));
    const previousButton = carousel.querySelector(".carousel-prev");
    const nextButton = carousel.querySelector(".carousel-next");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let current = 0;
    let timer;

    const showSlide = (index) => {
        current = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => slide.classList.toggle("is-active", i === current));
        dots.forEach((dot, i) => dot.classList.toggle("is-active", i === current));
    };

    const stop = () => window.clearInterval(timer);

    const start = () => {
        if (prefersReducedMotion) {
            return;
        }
        stop();
        timer = window.setInterval(() => showSlide(current + 1), 5000);
    };

    previousButton.addEventListener("click", () => {
        showSlide(current - 1);
        start();
    });

    nextButton.addEventListener("click", () => {
        showSlide(current + 1);
        start();
    });

    dots.forEach((dot, index) => {
        dot.addEventListener("click", () => {
            showSlide(index);
            start();
        });
    });

    carousel.addEventListener("mouseenter", stop);
    carousel.addEventListener("mouseleave", start);

    start();
}
