// Reveal sections as they enter the viewport, and animate the
// dimension-line skill meters once their section is visible.

document.addEventListener('DOMContentLoaded', () => {
  const revealEls = document.querySelectorAll('.reveal');

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');

        // if this section contains skill meters, fill them in
        entry.target.querySelectorAll('.dim-fill').forEach((bar) => {
          const pct = bar.getAttribute('data-fill') || '0';
          requestAnimationFrame(() => {
            bar.style.width = pct + '%';
          });
        });

        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  revealEls.forEach((el) => io.observe(el));
});
