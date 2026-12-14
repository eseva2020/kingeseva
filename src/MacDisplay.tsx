import { useRef } from 'react';

// Perspective-matched HTML layer over the supplied, unmodified Mac photograph.
export function DesktopDisplay({ label }: { label: string }) {
  const host = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = host.current;
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches || !matchMedia('(pointer:fine)').matches) return;
    const r = el.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    el.style.setProperty('--mac-rx', `${(-ny * 8).toFixed(2)}deg`);
    el.style.setProperty('--mac-ry', `${(nx * 10).toFixed(2)}deg`);
    el.style.setProperty('--mac-gx', `${(50 + nx * 30).toFixed(1)}%`);
    el.style.setProperty('--mac-gy', `${(50 + ny * 30).toFixed(1)}%`);
  };

  const onLeave = () => {
    const el = host.current;
    if (!el) return;
    el.style.setProperty('--mac-rx', '0deg');
    el.style.setProperty('--mac-ry', '0deg');
    el.style.setProperty('--mac-gx', '44%');
    el.style.setProperty('--mac-gy', '48%');
  };

  return (
    <div
      ref={host}
      className="about-art mac-reference-art"
      role="img"
      aria-label={label}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      <div className="mac-stage">
        <svg viewBox="0 0 987 810" className="mac-reference-scene" aria-hidden="true">
          <image href="/assets/mac-reference.png" width="987" height="810" />
          <foreignObject x="0" y="0" width="987" height="810" overflow="visible">
            <div
              className="mac-website-window"
              style={{
                transform:
                  'matrix3d(0.441806882175,0.13110129326,0,0.000199222004,0.032801302594,0.463467637389,0,-0.000029937532,0,0,1,0,60,48,0,1)'
              }}
            >
              <div className="mac-browser-bar">
                <span className="mac-window-dots">● ● ●</span>
                <span className="mac-browser-address">KING e-Seva Services</span>
              </div>
              <img src="/assets/website-home-screen.webp" alt="" width="1440" height="900" loading="lazy" />
              <span className="mac-screen-glare" />
            </div>
          </foreignObject>
        </svg>
      </div>
    </div>
  );
}
