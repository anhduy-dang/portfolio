// Pháo hoa giấy nhẹ, tự viết bằng canvas – không cần thư viện ngoài.
// Bắn từ hai góc dưới màn hình rồi rơi xuống, tự dọn dẹp khi xong.

const COLORS = ["#b5653e", "#d9a066", "#e8c9a0", "#8a9a7b", "#6f6a62", "#2b2a28", "#f2ede4"];

export function fireConfetti({ count = 160, duration = 3200 } = {}) {
  if (typeof window === "undefined") return () => {};
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100%",
    height: "100%",
    pointerEvents: "none",
    zIndex: "100",
  });
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const resize = () => {
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  const w = window.innerWidth;
  const h = window.innerHeight;
  const scale = Math.min(1, w / 900) * 0.4 + 0.6; // điện thoại bắn nhẹ hơn một chút
  const particles = Array.from({ length: count }, (_, i) => {
    const fromLeft = i % 2 === 0;
    const angle = (fromLeft ? -60 : -120) + (Math.random() - 0.5) * 40; // độ, hướng lên trên
    const speed = (9 + Math.random() * 9) * scale;
    return {
      x: fromLeft ? w * 0.08 : w * 0.92,
      y: h + 10,
      vx: Math.cos((angle * Math.PI) / 180) * speed,
      vy: Math.sin((angle * Math.PI) / 180) * speed * 1.35,
      size: 6 + Math.random() * 6,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      rotation: Math.random() * Math.PI,
      spin: (Math.random() - 0.5) * 0.3,
      tilt: Math.random() * Math.PI,
      tiltSpeed: 0.05 + Math.random() * 0.1,
      round: Math.random() < 0.3,
    };
  });

  let frame;
  let stopped = false;
  const start = performance.now();

  const cleanup = () => {
    if (stopped) return;
    stopped = true;
    cancelAnimationFrame(frame);
    window.removeEventListener("resize", resize);
    canvas.remove();
  };

  const tick = (now) => {
    const elapsed = now - start;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const fade = Math.max(0, Math.min(1, (duration - elapsed) / 600));
    let alive = 0;

    for (const p of particles) {
      p.vx *= 0.985;
      p.vy = p.vy * 0.985 + 0.32; // trọng lực
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.spin;
      p.tilt += p.tiltSpeed;
      if (p.y < window.innerHeight + 20) alive++;

      ctx.save();
      ctx.globalAlpha = fade;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2.4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, (p.size / 2) * Math.abs(Math.cos(p.tilt)) + 1);
      }
      ctx.restore();
    }

    if (elapsed < duration && alive > 0) frame = requestAnimationFrame(tick);
    else cleanup();
  };
  frame = requestAnimationFrame(tick);

  return cleanup;
}
