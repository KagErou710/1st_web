document.addEventListener("DOMContentLoaded", () => {
  const revealElements = document.querySelectorAll(".scroll-reveal");
  if (revealElements.length === 0) return;

  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  };

  const observer = new IntersectionObserver((entries, self) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
        self.unobserve(el);
      }
    });
  }, observerOptions);

  revealElements.forEach((el) => {
    const delay = el.getAttribute("data-delay") || "0";
    const duration = el.getAttribute("data-duration") || "800";
    const distance = el.getAttribute("data-distance") || "30";

    // Set initial transition styles dynamically
    el.style.opacity = "0";
    el.style.transform = `translateY(${distance}px)`;
    el.style.transition = `opacity ${duration}ms cubic-bezier(0.25, 0.8, 0.25, 1) ${delay}ms, transform ${duration}ms cubic-bezier(0.25, 0.8, 0.25, 1) ${delay}ms`;
    el.style.willChange = "transform, opacity";

    observer.observe(el);
  });
});
