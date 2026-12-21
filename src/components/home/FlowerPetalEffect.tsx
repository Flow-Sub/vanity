import type { CSSProperties } from 'react';

const petals = [
  { left: '18%', size: 12, duration: 28, delay: -7, sway: 16, rotation: 240, image: 1 },
  { left: '62%', size: 15, duration: 34, delay: -22, sway: 20, rotation: -280, image: 2 },
  { left: '88%', size: 11, duration: 31, delay: -13, sway: 14, rotation: 220, image: 1 },
];

export const FlowerPetalEffect = () => (
  <div className="vanity-petal-layer" aria-hidden="true">
    {petals.map((petal, index) => (
      <img
        key={`${petal.left}-${index}`}
        src={`/assets/vanity-reference/petal${petal.image}.webp`}
        alt=""
        className="vanity-petal"
        style={
          {
            left: petal.left,
            width: `${petal.size}px`,
            animationDuration: `${petal.duration}s`,
            animationDelay: `${petal.delay}s`,
            '--petal-sway': `${petal.sway}px`,
            '--petal-sway-reverse': `${petal.sway * -0.65}px`,
            '--petal-rotation-quarter': `${petal.rotation * 0.25}deg`,
            '--petal-rotation-half': `${petal.rotation * 0.5}deg`,
            '--petal-rotation-three-quarter': `${petal.rotation * 0.75}deg`,
            '--petal-rotation': `${petal.rotation}deg`,
          } as CSSProperties
        }
      />
    ))}
  </div>
);
