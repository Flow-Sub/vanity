export function animateAddToBag(origin: DOMRect, imageUrl: string) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const thumbnail = document.createElement('img');
  if (typeof thumbnail.animate !== 'function') return;

  const bag = document.querySelector<HTMLButtonElement>('[data-shopping-bag]');
  const target = bag?.getBoundingClientRect();
  const startX = origin.left + origin.width / 2;
  const startY = origin.top + origin.height / 2;
  const targetVisible = target && target.width > 0 && target.bottom > 0 && target.top < window.innerHeight;
  const travelX = targetVisible ? target.left + target.width / 2 - startX : 0;
  const travelY = targetVisible ? target.top + target.height / 2 - startY : -48;
  const lift = targetVisible ? Math.min(40, Math.abs(travelX) * 0.2) : 0;

  thumbnail.src = imageUrl;
  thumbnail.alt = '';
  thumbnail.setAttribute('aria-hidden', 'true');
  thumbnail.className = 'pointer-events-none fixed z-[80] size-12 rounded-full border border-crimson/20 bg-white object-contain p-1 shadow-md';
  thumbnail.style.left = `${startX - 24}px`;
  thumbnail.style.top = `${startY - 24}px`;
  document.body.append(thumbnail);

  const flight = thumbnail.animate([
    { transform: 'scale(0.7)', opacity: 0.65 },
    { transform: `translate(${travelX * 0.45}px, ${travelY * 0.55 - lift}px) scale(1)`, opacity: 1, offset: 0.55 },
    { transform: `translate(${travelX}px, ${travelY}px) scale(0.25)`, opacity: 0 },
  ], { duration: targetVisible ? 520 : 300, easing: 'cubic-bezier(0.2, 0.65, 0.3, 1)', fill: 'forwards' });

  flight.onfinish = () => {
    thumbnail.remove();
    if (targetVisible && bag?.isConnected) {
      bag.animate([{ scale: 1 }, { scale: 1.1 }, { scale: 1 }], { duration: 230, easing: 'ease-out' });
    }
  };
  flight.oncancel = () => thumbnail.remove();
}
