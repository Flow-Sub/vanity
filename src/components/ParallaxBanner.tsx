import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';
import { HERO_IMAGE } from '../data/products';

export const ParallaxBanner: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress of this specific section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Background image moves smoothly slower than scroll (authentic parallax)
  const imageY = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);
  // Foreground content moves slightly faster for multi-plane depth
  const textY = useTransform(scrollYProgress, [0, 1], ['25px', '-25px']);
  const cardY = useTransform(scrollYProgress, [0, 1], ['40px', '-40px']);

  return (
    <section
      ref={containerRef}
      className="relative my-20 lg:my-32 h-[480px] sm:h-[540px] lg:h-[600px] overflow-hidden rounded-3xl sm:rounded-[3rem] mx-6 max-w-[1440px] xl:mx-auto border border-[#6B011B]/15 shadow-2xl"
    >
      {/* Parallax Background Image Layer */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-x-0 -top-[20%] -bottom-[20%] w-full h-[140%] pointer-events-none"
      >
        <img
          src={HERO_IMAGE}
          alt="Vanity.pk Editorial Craftsmanship"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover scale-105 filter brightness-[0.82] contrast-[1.05]"
        />
        {/* Soft luxury scrims */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
      </motion.div>

      {/* Foreground Content with Multi-Plane Parallax Movement */}
      <div className="relative z-10 h-full max-w-[1440px] mx-auto px-8 sm:px-16 flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Text Layer */}
          <motion.div
            style={{ y: textY }}
            className="lg:col-span-7 space-y-5 text-white max-w-xl"
          >
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#D9A96B] font-semibold">
              <Sparkles className="w-4 h-4 text-[#D9A96B]" />
              <span>Sensory Comfort & Sizing Precision</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-medium leading-[1.1] text-white">
              The layer closest to your skin <br />
              <em className="text-[#D9A96B] italic font-serif">should be your favorite.</em>
            </h2>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed font-light">
              Crafted from moisture-wicking organic combed cotton, ultra-thin memory foam, and French floral lace. Delivered with 100% discretion and doorstep exchanges across all 15 major cities in Pakistan.
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="px-8 py-3.5 rounded-full bg-[#6B011B] hover:bg-[#8B1E2F] text-white text-xs font-semibold tracking-widest uppercase transition-all shadow-xl shadow-black/40 inline-flex items-center gap-2"
              >
                <span>Explore All Bras</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/size-guide"
                className="px-8 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md border border-white/30 text-xs font-semibold tracking-widest uppercase transition-all"
              >
                Calculate My Size
              </Link>
            </div>
          </motion.div>

          {/* Floating Parallax Proof Card */}
          <motion.div
            style={{ y: cardY }}
            className="hidden lg:block lg:col-span-5"
          >
            <div className="bg-white/10 backdrop-blur-md p-6 rounded-3xl border border-white/20 text-white shadow-2xl space-y-4 max-w-sm ml-auto">
              <div className="flex items-center gap-2.5 text-[#D9A96B] text-xs uppercase tracking-wider font-semibold">
                <ShieldCheck className="w-4 h-4" />
                <span>The Vanity Guarantee</span>
              </div>
              <p className="text-xs text-white/90 leading-relaxed">
                "Finding bras in Pakistan used to mean awkward bazaars and poor sizing. Vanity.pk delivers genuine luxury right to your door with zero judgment and total privacy."
              </p>
              <div className="pt-2 border-t border-white/15 flex items-center justify-between text-xs text-white/70">
                <span>Verified Buyer</span>
                <span className="text-[#D9A96B] font-mono">Karachi &bull; Clifton</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
