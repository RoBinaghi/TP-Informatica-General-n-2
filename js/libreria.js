gsap.registerPlugin(ScrollTrigger);

// Anima todos los bloques principales dentro de <main> (portadas, secciones, artículos y grillas)
gsap.utils.toArray("main > *, main section > *").forEach((el) => {
  // Ignora elementos ocultos de Bootstrap (como modales o paneles cerrados con d-none)
  if (el.classList.contains("modal") || el.classList.contains("d-none")) return;

  gsap.fromTo(
    el,
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 0.7,
      ease: "power2.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: el,
        start: "top 88%",
        toggleActions: "play none none reset"
      }
    }
  );
});