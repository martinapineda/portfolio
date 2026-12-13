import { useEffect, useRef } from 'react';

// Cielo de estrellas en un canvas fijo detrás del contenido: titilan, se desplazan un poco al hacer scroll
// y cada tanto cruza una estrella fugaz. Con «reducir movimiento» se dibuja una sola vez, quieto.
export default function Starfield() {
  const canvas = useRef(null);

  useEffect(() => {
    const ctx = canvas.current.getContext('2d');
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let stars = [];
    let shooting = null;
    let frame;
    let width;
    let height;

    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.current.width = width * ratio;
      canvas.current.height = height * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      stars = Array.from({ length: Math.round((width * height) / 5200) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 1.2 + 0.25,
        depth: Math.random() * 0.5 + 0.1,
        phase: Math.random() * Math.PI * 2,
        speed: Math.random() * 1.5 + 0.5,
        tint: Math.random() < 0.25 ? '160, 205, 255' : '235, 242, 255',
      }));
      if (still) draw(0);
    }

    function draw(time) {
      ctx.clearRect(0, 0, width, height);
      const scroll = window.scrollY;
      for (const star of stars) {
        const y = (((star.y - scroll * star.depth) % height) + height) % height;
        const alpha = still ? 0.7 : 0.35 + 0.65 * Math.abs(Math.sin(time / 1000 * star.speed + star.phase));
        ctx.fillStyle = `rgba(${star.tint}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(star.x, y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (still) return;
      if (!shooting && Math.random() < 0.004) shooting = { x: Math.random() * width * 0.7, y: Math.random() * height * 0.4, life: 0 };
      if (shooting) {
        const { x, y, life } = shooting;
        const headX = x + life * 9;
        const headY = y + life * 4;
        const gradient = ctx.createLinearGradient(headX - 90, headY - 40, headX, headY);
        gradient.addColorStop(0, 'rgba(150, 200, 255, 0)');
        gradient.addColorStop(1, `rgba(220, 238, 255, ${1 - life / 60})`);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(headX - 90, headY - 40);
        ctx.lineTo(headX, headY);
        ctx.stroke();
        shooting.life += 1;
        if (shooting.life > 60) shooting = null;
      }
      frame = requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener('resize', resize);
    if (!still) frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvas} className="starfield" aria-hidden="true" />;
}
