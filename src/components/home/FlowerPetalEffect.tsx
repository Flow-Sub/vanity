import type { CSSProperties } from 'react';

const petals = [
  { left: '4%', size: 18, duration: 19, delay: -4, sway: 22, rotation: 410, image: 1 },
  { left: '13%', size: 25, duration: 24, delay: -17, sway: 34, rotation: -470, image: 2 },
  { left: '23%', size: 16, duration: 21, delay: -9, sway: 27, rotation: 380, image: 1 },
  { left: '34%', size: 22, duration: 26, delay: -21, sway: 42, rotation: -520, image: 2 },
  { left: '45%', size: 17, duration: 23, delay: -12, sway: 25, rotation: 450, image: 1 },
  { left: '56%', size: 26, duration: 28, delay: -7, sway: 38, rotation: -560, image: 2 },
  { left: '67%', size: 19, duration: 22, delay: -19, sway: 30, rotation: 420, image: 1 },
  { left: '76%', size: 23, duration: 25, delay: -14, sway: 36, rotation: -490, image: 2 },
  { left: '84%', size: 16, duration: 20, delay: -2, sway: 24, rotation: 390, image: 1 },
  { left: '91%', size: 24, duration: 27, delay: -23, sway: 40, rotation: -540, image: 2 },
  { left: '97%', size: 18, duration: 23, delay: -10, sway: 28, rotation: 440, image: 1 },
  { left: '50%', size: 14, duration: 18, delay: -16, sway: 20, rotation: -360, image: 2 },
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
