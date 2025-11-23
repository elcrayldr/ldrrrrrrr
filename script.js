
// Parallax del hero en scroll
document.addEventListener("scroll", () => {
  const heroMedia = document.querySelector(".lz-hero-media");
  const scrollY = window.scrollY || window.pageYOffset;

  if (heroMedia) {
    // Escala y desplazamiento suave estilo tráiler cinematográfico
    const baseScale = 1.06;
    const extraScale = Math.min(scrollY / 2800, 0.16);
    const translateY = Math.min(scrollY / 20, 56);
    heroMedia.style.transform = `scale(${baseScale + extraScale}) translate3d(0, ${translateY}px, 0)`;
  }
});

// Reveal on scroll (opacidad)
const revealElements = document.querySelectorAll(".reveal-on-scroll");
const panelCards = document.querySelectorAll(".lz-panel-card");

function handleReveal() {
  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      el.classList.add("visible");
    }
  });

  panelCards.forEach((card, index) => {
    const rect = card.getBoundingClientRect();
    if (rect.top < triggerBottom) {
      // pequeño delay escalonado tipo "cards" entrando una a una
      setTimeout(() => {
        card.classList.add("visible");
      }, index * 90);
    }
  });
}

window.addEventListener("scroll", handleReveal);
window.addEventListener("load", handleReveal);

// SCROLL FX parallax para bloques (similar feeling a secciones que se mueven al hacer scroll)
const scrollFxElements = document.querySelectorAll(".lz-scroll-fx");

function updateScrollFx() {
  const viewportHeight = window.innerHeight;

  scrollFxElements.forEach((el) => {
    const speed = parseFloat(el.dataset.speed || "0.2");
    const rect = el.getBoundingClientRect();

    // Porcentaje de la sección dentro de la pantalla (0 a 1)
    const progress = Math.min(
      1,
      Math.max(0, (viewportHeight - rect.top) / (viewportHeight + rect.height))
    );

    // Centrado alrededor de 0 para que el movimiento sea suave
    const offset = (progress - 0.5) * 80 * speed;

    // En móviles (iPhone) lo suavizamos un poco
    const isMobile = window.innerWidth < 800;
    const finalOffset = isMobile ? offset * 0.7 : offset;

    // Aplicamos solo en Y para que recuerde al efecto "bloques flotando"
    el.style.transform = `translate3d(0, ${finalOffset}px, 0)`;
  });
}

// Optimizar scroll con requestAnimationFrame (fluido en iPhone)
let ticking = false;

function onScroll() {
  if (!ticking) {
    window.requestAnimationFrame(() => {
      updateScrollFx();
      ticking = false;
    });
    ticking = true;
  }
}

window.addEventListener("scroll", onScroll);
window.addEventListener("load", () => {
  updateScrollFx();
  handleReveal();
});

// Evitar submit real del formulario (solo demo visual)
const form = document.querySelector(".lz-cta-form");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Este formulario es solo de ejemplo. Escríbenos a lazetaestudios@gmail.com para reservar.");
  });
}
