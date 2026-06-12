const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach((element, index) => {
  element.style.transitionDelay = `${(index % 4) * 70}ms`;
  observer.observe(element);
});

window.addEventListener("scroll", () => {
  const art = document.querySelector(".hero-art");
  if (art) {
    art.style.transform = `scale(1.03) translateY(${window.scrollY * 0.05}px)`;
  }
}, { passive: true });
