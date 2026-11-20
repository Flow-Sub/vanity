import { motion } from 'motion/react';

const features = [
  {
    image: '/assets/vanity-reference/p-hooks.webp',
    title: 'Tailored, adjustable fit',
    description: 'A secure hook-and-eye closure that adapts comfortably to your body through the day.',
  },
  {
    image: '/assets/vanity-reference/p-straps.webp',
    title: 'Adjustable straps',
    description: 'Easy-glide adjusters and resilient straps designed to stay comfortably in place.',
  },
  {
    image: '/assets/vanity-reference/p-side.webp',
    title: 'Pure single-layer cotton',
    description: 'Breathable cotton cups provide light, natural shaping without trapping heat.',
  },
  {
    image: '/assets/vanity-reference/p-fabric.webp',
    title: 'Reinforced side support',
    description: 'Thoughtful side stitching helps prevent rolling, bunching and uncomfortable digging.',
  },
];

export const WhyWomenChooseVanity = () => (
  <section className="relative mx-auto w-full max-w-[1440px] px-6" aria-labelledby="why-vanity-title">
    <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
      <div>
        <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8B1E2F]">
          Made for everyday comfort
        </span>
        <h2
          id="why-vanity-title"
          className="mt-1 font-serif text-3xl font-medium text-[#201A1C] sm:text-4xl"
        >
          Why women choose <em className="font-serif italic text-[#8B1E2F]">Vanity</em>
        </h2>
      </div>
      <p className="max-w-xl text-sm leading-relaxed text-[#7A6366]">
        Bras engineered for long days and Pakistani summers, with breathable materials and dependable support.
      </p>
    </div>

    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {features.map((feature, index) => (
        <motion.article
          key={feature.title}
          initial={{ opacity: 0, y: 28, scale: 0.97 }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.55, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="group overflow-hidden rounded-2xl border border-[#6B011B]/10 bg-[#FBF3F1] shadow-[0_18px_45px_-32px_rgba(107,1,27,0.45)]"
        >
          <div className="aspect-[3/4] overflow-hidden bg-[#F6E8E6]">
            <img
              src={feature.image}
              alt={feature.title}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
          </div>
          <div className="space-y-2 p-5">
            <h3 className="font-serif text-xl font-medium leading-tight text-[#201A1C]">{feature.title}</h3>
            <p className="text-sm leading-relaxed text-[#7A6366]">{feature.description}</p>
          </div>
        </motion.article>
      ))}
    </div>
  </section>
);
