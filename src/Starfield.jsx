// Estrellas Y2K: figuras planas de cinco puntas, algo irregulares, repartidas por toda la página.
// Flotan y giran despacio, y se desplazan a distinta velocidad al hacer scroll (--scroll lo pone App).

// Generador pseudoaleatorio con semilla: la composición es siempre la misma en cada visita.
function seeded(seed) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Puntas de largo y ángulo apenas distintos: eso le da el aire dibujado a mano.
export function starPath(random = Math.random) {
  const points = [];
  for (let i = 0; i < 10; i++) {
    const outer = i % 2 === 0;
    const radius = outer ? 50 - random() * 6 : 19 + random() * 5;
    const angle = (Math.PI / 5) * i - Math.PI / 2 + (random() - 0.5) * 0.12;
    points.push(`${(50 + radius * Math.cos(angle)).toFixed(1)} ${(50 + radius * Math.sin(angle)).toFixed(1)}`);
  }
  return `M${points.join('L')}Z`;
}

const random = seeded(2000);
const colors = ['#9db4da', '#7f9fd4', '#b9cbe8', '#5f86c9'];
const stars = Array.from({ length: 34 }, (_, index) => {
  const big = index % 7 === 0;
  return {
    path: starPath(random),
    // Alternan lados para dejar libre el centro, donde va el texto.
    left: index % 2 ? 62 + random() * 42 : -6 + random() * 36,
    top: (index / 34) * 100 + random() * 2.5,
    size: big ? 150 + random() * 170 : 18 + random() * 70,
    rotate: random() * 70 - 35,
    depth: (big ? 0.12 : 0.02) + random() * 0.18,
    duration: 9 + random() * 14,
    delay: -random() * 20,
    color: colors[index % colors.length],
    opacity: big ? 0.16 + random() * 0.08 : 0.35 + random() * 0.45,
  };
});

export default function Starfield() {
  return (
    <div className="y2k-stars" aria-hidden="true">
      {stars.map((star, index) => (
        <span key={index} className="y2k-star" style={{ left: `${star.left}%`, top: `${star.top}%`, '--depth': star.depth }}>
          <svg viewBox="0 0 100 100" width={star.size} height={star.size} style={{ '--rotate': `${star.rotate}deg`, animationDuration: `${star.duration}s`, animationDelay: `${star.delay}s`, opacity: star.opacity }}>
            <path d={star.path} fill={star.color} />
          </svg>
        </span>
      ))}
    </div>
  );
}
