import { memo } from 'react';

// Richer romantic flowers & petals rain (~50 blossoms & petals across two depth planes).
// Back layer drifts softly across the full scene behind the card;
// Front layer floats gently along the left/right edges so the exact wedding card stays clear.
const BACK_PETALS = [
  { left: '3%', size: 16, dur: 11.2, delay: -1.2, sway: 28, rot: 220, type: 'petal-blush', opacity: 0.74, blur: 0.5 },
  { left: '8%', size: 12, dur: 13.6, delay: -6.8, sway: -22, rot: -180, type: 'blossom', opacity: 0.68, blur: 0.7 },
  { left: '13%', size: 15, dur: 10.8, delay: -3.4, sway: 30, rot: 250, type: 'petal-ivory', opacity: 0.7, blur: 0.6 },
  { left: '18%', size: 14, dur: 12.6, delay: -9.1, sway: -26, rot: -210, type: 'petal-gold', opacity: 0.62, blur: 0.9 },
  { left: '23%', size: 11, dur: 14.2, delay: -4.7, sway: 24, rot: 195, type: 'floret', opacity: 0.6, blur: 1.0 },
  { left: '28%', size: 15, dur: 11.9, delay: -10.5, sway: -32, rot: 260, type: 'petal-blush', opacity: 0.62, blur: 0.9 },
  { left: '33%', size: 13, dur: 13.8, delay: -2.1, sway: 20, rot: -190, type: 'blossom', opacity: 0.58, blur: 1.0 },
  { left: '39%', size: 12, dur: 14.6, delay: -7.9, sway: -24, rot: 230, type: 'petal-ivory', opacity: 0.58, blur: 1.1 },
  { left: '44%', size: 11, dur: 15.1, delay: -12.0, sway: 22, rot: -240, type: 'floret', opacity: 0.56, blur: 1.1 },
  { left: '49%', size: 14, dur: 12.8, delay: -5.3, sway: -28, rot: 215, type: 'petal-gold', opacity: 0.56, blur: 1.1 },
  { left: '54%', size: 13, dur: 13.3, delay: -0.9, sway: 26, rot: -200, type: 'petal-blush', opacity: 0.58, blur: 1.0 },
  { left: '59%', size: 12, dur: 14.9, delay: -8.6, sway: -22, rot: 240, type: 'blossom', opacity: 0.58, blur: 1.0 },
  { left: '64%', size: 15, dur: 11.7, delay: -3.8, sway: 30, rot: -185, type: 'petal-ivory', opacity: 0.62, blur: 0.9 },
  { left: '69%', size: 11, dur: 15.4, delay: -11.2, sway: -20, rot: 205, type: 'floret', opacity: 0.6, blur: 0.9 },
  { left: '74%', size: 15, dur: 12.1, delay: -6.1, sway: 28, rot: -235, type: 'petal-gold', opacity: 0.66, blur: 0.8 },
  { left: '79%', size: 13, dur: 13.0, delay: -1.7, sway: -26, rot: 225, type: 'petal-blush', opacity: 0.68, blur: 0.7 },
  { left: '84%', size: 16, dur: 11.4, delay: -9.8, sway: 24, rot: -215, type: 'blossom', opacity: 0.72, blur: 0.6 },
  { left: '89%', size: 12, dur: 13.9, delay: -4.2, sway: -18, rot: 190, type: 'petal-ivory', opacity: 0.7, blur: 0.6 },
  { left: '94%', size: 16, dur: 10.9, delay: -7.4, sway: -26, rot: 245, type: 'petal-blush', opacity: 0.74, blur: 0.5 },
  { left: '6%', size: 10, dur: 16.2, delay: -13.1, sway: 20, rot: -165, type: 'petal-gold', opacity: 0.56, blur: 0.9 },
  { left: '16%', size: 13, dur: 14.5, delay: -0.5, sway: 22, rot: 210, type: 'blossom', opacity: 0.64, blur: 0.8 },
  { left: '36%', size: 11, dur: 15.8, delay: -6.3, sway: -18, rot: -220, type: 'petal-gold', opacity: 0.54, blur: 1.0 },
  { left: '61%', size: 10, dur: 16.4, delay: -10.9, sway: 20, rot: 180, type: 'petal-ivory', opacity: 0.54, blur: 1.0 },
  { left: '81%', size: 14, dur: 14.1, delay: -2.9, sway: -24, rot: -205, type: 'floret', opacity: 0.66, blur: 0.7 },
  { left: '92%', size: 11, dur: 15.0, delay: -12.4, sway: 18, rot: 230, type: 'blossom', opacity: 0.68, blur: 0.6 },
  { left: '26%', size: 12, dur: 13.5, delay: -8.0, sway: -22, rot: -170, type: 'petal-ivory', opacity: 0.58, blur: 0.9 },
];

const FRONT_MARGIN_PETALS = [
  { left: '1.5%', size: 18, dur: 10.2, delay: -0.4, sway: 22, rot: 260, type: 'blossom', opacity: 0.9, blur: 0 },
  { left: '4%', size: 13, dur: 12.1, delay: -5.8, sway: -16, rot: -210, type: 'petal-blush', opacity: 0.84, blur: 0.1 },
  { left: '6.5%', size: 16, dur: 11.0, delay: -3.1, sway: 20, rot: 230, type: 'petal-ivory', opacity: 0.86, blur: 0 },
  { left: '9%', size: 12, dur: 13.4, delay: -8.4, sway: -18, rot: -195, type: 'floret', opacity: 0.8, blur: 0.2 },
  { left: '11.5%', size: 15, dur: 10.6, delay: -1.9, sway: 24, rot: 245, type: 'petal-gold', opacity: 0.82, blur: 0.2 },
  { left: '14%', size: 11, dur: 14.0, delay: -10.2, sway: -15, rot: -240, type: 'blossom', opacity: 0.76, blur: 0.3 },
  { left: '16.5%', size: 14, dur: 12.3, delay: -6.7, sway: 18, rot: 205, type: 'petal-blush', opacity: 0.78, blur: 0.2 },
  { left: '19%', size: 11, dur: 13.8, delay: -4.1, sway: -16, rot: -175, type: 'petal-ivory', opacity: 0.72, blur: 0.4 },
  { left: '3%', size: 10, dur: 14.8, delay: -9.5, sway: 26, rot: 290, type: 'floret', opacity: 0.74, blur: 0.3 },
  { left: '10%', size: 17, dur: 11.5, delay: -12.6, sway: 20, rot: -260, type: 'blossom', opacity: 0.85, blur: 0 },
  { left: '13%', size: 12, dur: 12.9, delay: -0.8, sway: -20, rot: 185, type: 'petal-gold', opacity: 0.78, blur: 0.2 },
  { left: '7.5%', size: 14, dur: 13.6, delay: -7.2, sway: 16, rot: 215, type: 'petal-blush', opacity: 0.82, blur: 0.1 },

  { left: '80.5%', size: 11, dur: 13.7, delay: -2.6, sway: 16, rot: 185, type: 'petal-ivory', opacity: 0.74, blur: 0.4 },
  { left: '83%', size: 14, dur: 11.9, delay: -7.5, sway: -18, rot: -225, type: 'floret', opacity: 0.78, blur: 0.2 },
  { left: '85.5%', size: 12, dur: 13.1, delay: -0.9, sway: 20, rot: 240, type: 'petal-gold', opacity: 0.8, blur: 0.2 },
  { left: '88%', size: 16, dur: 10.5, delay: -6.1, sway: -22, rot: -250, type: 'petal-blush', opacity: 0.86, blur: 0 },
  { left: '90.5%', size: 13, dur: 12.6, delay: -11.0, sway: 18, rot: 200, type: 'blossom', opacity: 0.86, blur: 0.1 },
  { left: '93%', size: 15, dur: 11.2, delay: -4.4, sway: -20, rot: -215, type: 'petal-ivory', opacity: 0.88, blur: 0 },
  { left: '95.5%', size: 19, dur: 10.0, delay: -8.8, sway: -24, rot: 265, type: 'blossom', opacity: 0.92, blur: 0 },
  { left: '97.5%', size: 12, dur: 13.5, delay: -3.3, sway: -16, rot: -190, type: 'petal-gold', opacity: 0.8, blur: 0.2 },
  { left: '86.5%', size: 10, dur: 14.9, delay: -9.9, sway: 22, rot: 280, type: 'petal-blush', opacity: 0.74, blur: 0.3 },
  { left: '91.5%', size: 17, dur: 11.7, delay: -1.4, sway: -18, rot: -230, type: 'blossom', opacity: 0.86, blur: 0 },
  { left: '94%', size: 11, dur: 14.2, delay: -6.9, sway: -24, rot: 275, type: 'floret', opacity: 0.76, blur: 0.3 },
  { left: '84.5%', size: 13, dur: 12.4, delay: -12.1, sway: 18, rot: -205, type: 'petal-ivory', opacity: 0.8, blur: 0.2 },
];

function FlowerGlyph({ type }) {
  if (type === 'blossom') {
    return (
      <svg viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="blossomFill" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#fffdf9" />
            <stop offset="68%" stopColor="#f9eee3" />
            <stop offset="100%" stopColor="#edd8c7" />
          </radialGradient>
        </defs>
        <g fill="url(#blossomFill)" stroke="#dcc2a0" strokeWidth="0.45" strokeOpacity="0.55">
          <ellipse cx="18" cy="8.8" rx="5.2" ry="7.4" />
          <ellipse cx="18" cy="8.8" rx="5.2" ry="7.4" transform="rotate(72 18 18)" />
          <ellipse cx="18" cy="8.8" rx="5.2" ry="7.4" transform="rotate(144 18 18)" />
          <ellipse cx="18" cy="8.8" rx="5.2" ry="7.4" transform="rotate(216 18 18)" />
          <ellipse cx="18" cy="8.8" rx="5.2" ry="7.4" transform="rotate(288 18 18)" />
        </g>
        <circle cx="18" cy="18" r="3.4" fill="#d9b77a" />
        <circle cx="18" cy="18" r="1.5" fill="#f7e7c1" />
      </svg>
    );
  }

  if (type === 'floret') {
    return (
      <svg viewBox="0 0 36 36" xmlns="http://www.w3.org/2000/svg">
        <g fill="#fcf6ec" stroke="#d8bea0" strokeWidth="0.45" strokeOpacity="0.5">
          <ellipse cx="18" cy="9.5" rx="4.6" ry="7.2" />
          <ellipse cx="18" cy="9.5" rx="4.6" ry="7.2" transform="rotate(90 18 18)" />
          <ellipse cx="18" cy="9.5" rx="4.6" ry="7.2" transform="rotate(180 18 18)" />
          <ellipse cx="18" cy="9.5" rx="4.6" ry="7.2" transform="rotate(270 18 18)" />
        </g>
        <circle cx="18" cy="18" r="2.6" fill="#caa568" />
      </svg>
    );
  }

  if (type === 'petal-blush') {
    return (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="blushPetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fdf3ee" />
            <stop offset="60%" stopColor="#f3d8cf" />
            <stop offset="100%" stopColor="#e4bfb2" />
          </linearGradient>
        </defs>
        <path
          d="M16 3 C23 6, 27 14, 24 22 C22 27, 17 29, 13 27 C8 25, 6 18, 9 11 C11 7, 13 4, 16 3 Z"
          fill="url(#blushPetal)"
          opacity="0.92"
        />
        <path d="M16 6 C14 13, 14 20, 14.5 26" stroke="#fff8f5" strokeWidth="0.7" fill="none" opacity="0.55" />
      </svg>
    );
  }

  if (type === 'petal-gold') {
    return (
      <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="goldPetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fbf2dc" />
            <stop offset="60%" stopColor="#e6cba0" />
            <stop offset="100%" stopColor="#cfb079" />
          </linearGradient>
        </defs>
        <path
          d="M16 4 C23 8, 26 15, 22 23 C19 27, 13 28, 10 24 C6 19, 8 11, 13 6 Z"
          fill="url(#goldPetal)"
          opacity="0.88"
        />
      </svg>
    );
  }

  // petal-ivory
  return (
    <svg viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="ivoryPetal" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fffdf9" />
          <stop offset="65%" stopColor="#f5ecdd" />
          <stop offset="100%" stopColor="#e4d4bd" />
        </linearGradient>
      </defs>
      <path
        d="M17 3 C24 7, 26 16, 22 23 C19 28, 13 28, 10 23 C7 17, 9 9, 17 3 Z"
        fill="url(#ivoryPetal)"
        opacity="0.94"
      />
    </svg>
  );
}

function PetalStream({ items, layerClass, active }) {
  return (
    <div className={`flower-rain ${layerClass} ${active ? 'is-active' : ''}`} aria-hidden="true">
      {items.map((p, idx) => (
        <span
          key={idx}
          className="flower-drop"
          style={{
            left: p.left,
            width: `${p.size}px`,
            height: `${p.size}px`,
            '--fall-dur': `${p.dur}s`,
            '--fall-delay': `${p.delay}s`,
            '--sway-x': `${p.sway}px`,
            '--spin-deg': `${p.rot}deg`,
            '--peak-opacity': p.opacity,
            filter: p.blur ? `blur(${p.blur}px)` : undefined,
          }}
        >
          <span className="flower-tumble" style={{ '--tumble-dur': `${(p.dur * 0.42).toFixed(2)}s` }}>
            <FlowerGlyph type={p.type} />
          </span>
        </span>
      ))}
    </div>
  );
}

export const FlowerRainBack = memo(function FlowerRainBack({ active }) {
  return <PetalStream items={BACK_PETALS} layerClass="flower-rain-back" active={active} />;
});

export const FlowerRainFront = memo(function FlowerRainFront({ active }) {
  return <PetalStream items={FRONT_MARGIN_PETALS} layerClass="flower-rain-front" active={active} />;
});
