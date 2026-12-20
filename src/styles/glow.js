// Atualiza a posição do mouse (--mx / --my) no card sob o cursor,
// usada pela luz de hover da classe .card-glow (ver styles/global.css).
document.addEventListener(
  "pointermove",
  (e) => {
    const card = e.target instanceof Element && e.target.closest(".card-glow");
    if (!card) return;
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    card.style.setProperty("--my", `${e.clientY - rect.top}px`);
  },
  { passive: true }
);
