// Draw only the visible area; the canvas follows the viewport within the page.
export function startSnowfall(canvas) {
  if (!canvas) return;
  const context = canvas.getContext('2d');
  if (!context) return;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const container = canvas.parentElement;
  const orderSection = document.querySelector('#arma');
  let flakes = [];
  let width = 0;
  let height = 0;
  let offset = 0;
  let frame = 0;
  let previous = 0;
  let lastDraw = 0;

  function sizeCanvas() {
    width = window.innerWidth;
    height = window.innerHeight;
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    canvas.style.height = `${height}px`;
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const count = Math.min(300, Math.max(100, Math.round(width * height / 4200)));
    flakes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1 + Math.random() * 1.8,
      speed: 10 + Math.random() * 25,
      drift: (Math.random() - .5) * 9,
      alpha: .4 + Math.random() * .5,
    }));
    positionCanvas();
  }

  function positionCanvas() {
    const next = Math.max(0, -container.getBoundingClientRect().top);
    const delta = next - offset;
    offset = next;
    canvas.style.top = `${offset}px`;
    for (const flake of flakes) {
      flake.y -= delta;
      if (flake.y < 0 || flake.y > height) flake.y = Math.random() * height;
    }
  }

  function draw(time) {
    if (!previous) previous = time;
    if (time - lastDraw >= 33) {
      const elapsed = Math.min((time - previous) / 1000, .1);
      previous = time;
      lastDraw = time;
      context.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        flake.y += flake.speed * elapsed;
        flake.x += flake.drift * elapsed;
        if (flake.y > height + 5) { flake.y = -5; flake.x = Math.random() * width; }
        if (flake.x < -5) flake.x = width + 5;
        if (flake.x > width + 5) flake.x = -5;
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius + .6, 0, Math.PI * 2);
        context.fillStyle = `rgba(89, 57, 38, ${flake.alpha * .3})`;
        context.fill();
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 255, 255, ${flake.alpha})`;
        context.fill();
      }
      if (orderSection) {
        const orderBounds = orderSection.getBoundingClientRect();
        const canvasBounds = canvas.getBoundingClientRect();
        const top = Math.max(0, orderBounds.top - canvasBounds.top);
        const bottom = Math.min(height, orderBounds.bottom - canvasBounds.top);
        if (bottom > top) context.clearRect(0, top, width, bottom - top);
      }
    }
    frame = requestAnimationFrame(draw);
  }

  function syncAnimation() {
    cancelAnimationFrame(frame);
    frame = 0;
    previous = 0;
    if (reduceMotion.matches || document.hidden) {
      context.clearRect(0, 0, width, height);
      return;
    }
    frame = requestAnimationFrame(draw);
  }

  sizeCanvas();
  window.addEventListener('resize', sizeCanvas, { passive: true });
  window.addEventListener('scroll', positionCanvas, { passive: true });
  document.addEventListener('visibilitychange', syncAnimation);
  reduceMotion.addEventListener('change', syncAnimation);
  syncAnimation();
}
