import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'motion/react';
import { Package, ShieldCheck, Truck, Lock, CheckCircle2, EyeOff, MapPin, Sparkles, Clock } from 'lucide-react';
import { PAKISTAN_CITIES } from '../data/products';

export const StickyDeliveryJourney: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedCity, setSelectedCity] = useState('Karachi');
  const [activeManualStep, setActiveManualStep] = useState<number | null>(null);

  const cityInfo = PAKISTAN_CITIES.find((c) => c.name === selectedCity) || PAKISTAN_CITIES[0];

  // Track scroll position within this journey section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const [scrollStep, setScrollStep] = useState(0);

  useEffect(() => {
    return scrollYProgress.on('change', (latest) => {
      if (activeManualStep !== null) return;
      if (latest < 0.28) {
        setScrollStep(0);
      } else if (latest < 0.58) {
        setScrollStep(1);
      } else if (latest < 0.85) {
        setScrollStep(2);
      } else {
        setScrollStep(3);
      }
    });
  }, [scrollYProgress, activeManualStep]);

  const activeStep = activeManualStep !== null ? activeManualStep : scrollStep;

  const steps = [
    {
      index: '01',
      title: 'Private Selection & Delicate Wrap',
      subtitle: 'Inspection in Karachi Hub',
      desc: 'Each piece undergoes a 4-point anatomical inspection for stitching, wire cushioning, and clasps. It is then wrapped in protective, acid-free blush tissue paper without any plastic tags.',
      highlight: 'Wrapped with care in dust-proof tissue',
      icon: Sparkles,
      visualTag: 'Stage 1: Premium Inspection',
    },
    {
      index: '02',
      title: '100% Plain Unbranded Box',
      subtitle: 'Zero Bra Mentions · Zero Logos',
      desc: 'Your order is packed inside an opaque, heavy-gauge corrugated brown shipping carton. There are NO logos, NO lingerie illustrations, and NO company names on the exterior.',
      highlight: 'Opaque brown carton with complete visual opacity',
      icon: EyeOff,
      visualTag: 'Stage 2: 100% Discreet Packaging',
    },
    {
      index: '03',
      title: 'Anonymous Courier Waybill',
      subtitle: 'Courier Manifest: "Apparel / Textiles"',
      desc: 'The shipping label printed for TCS, Leopard, or Call Courier contains only delivery coordinates. The contents category is generically designated as "Textiles" — courier riders have zero knowledge of contents.',
      highlight: 'Tamper-evident security tape seal applied',
      icon: Lock,
      visualTag: 'Stage 3: Sealed & Anonymously Labeled',
    },
    {
      index: '04',
      title: 'Doorstep Cash on Delivery',
      subtitle: `Dispatched across Pakistan (${cityInfo.transitDays})`,
      desc: `Pay cash at your doorstep only when the parcel is in your hands. Free express delivery on orders over Rs. 3,500 with complete 14-day hassle-free exchange support.`,
      highlight: `Express delivery to ${selectedCity} in ${cityInfo.transitDays}`,
      icon: Truck,
      visualTag: 'Stage 4: Doorstep COD Handover',
    },
  ];

  return (
    <section 
      ref={containerRef}
      className="relative bg-[#201A1C] text-[#FFF8F8] py-20 px-6 my-16 rounded-3xl sm:rounded-[3rem] max-w-[1440px] mx-auto border border-[#6B011B]/30 shadow-2xl overflow-hidden"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#6B011B]/30 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gradient-to-tr from-[#8B1E2F]/20 via-transparent to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Section Header */}
      <div className="text-center max-w-2xl mx-auto mb-16 relative z-10 space-y-3">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#D9A96B] font-semibold">
          <ShieldCheck className="w-4 h-4 text-[#D9A96B]" />
          <span>Interactive Packaging & Delivery Journey</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-white leading-tight">
          How your parcel travels with <br />
          <em className="text-[#D9A96B] italic font-serif">total privacy.</em>
        </h2>
        <p className="text-xs sm:text-sm text-white/70 leading-relaxed max-w-lg mx-auto">
          We understand discretion in Pakistani homes. Scroll through the live journey below to see our plain box packaging and doorstep Cash on Delivery protocol.
        </p>

        {/* City selector for delivery estimation */}
        <div className="pt-2 inline-flex items-center gap-2 bg-white/10 px-4 py-2 rounded-2xl border border-white/15 text-xs">
          <MapPin className="w-3.5 h-3.5 text-[#D9A96B]" />
          <span className="text-white/80">Simulate delivery to:</span>
          <select
            value={selectedCity}
            onChange={(e) => setSelectedCity(e.target.value)}
            className="bg-transparent text-[#D9A96B] font-bold focus:outline-none cursor-pointer"
          >
            {PAKISTAN_CITIES.map((c) => (
              <option key={c.name} value={c.name} className="bg-[#201A1C] text-white">
                {c.name} ({c.transitDays})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Sticky Grid: Left = Pinned Interactive Visual Stage, Right = Scroll Steps */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start relative z-10">
        {/* Sticky Visual Stage (Left) */}
        <div className="lg:col-span-6 lg:sticky lg:top-28 space-y-4">
          <div className="relative bg-[#161213] rounded-3xl border border-white/15 p-6 sm:p-8 shadow-2xl min-h-[440px] flex flex-col justify-between overflow-hidden">
            {/* Top Stage Tag */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <span className="text-xs uppercase tracking-widest text-[#D9A96B] font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#D9A96B] animate-pulse" />
                {steps[activeStep].visualTag}
              </span>
              <span className="text-xs font-mono text-white/60">
                Step {activeStep + 1} of 4
              </span>
            </div>

            {/* Central Animated Visual State */}
            <div className="py-8 my-auto flex flex-col items-center justify-center text-center">
              <AnimatePresence mode="wait">
                {activeStep === 0 && (
                  <motion.div
                    key="step-0"
                    initial={{ scale: 0.85, opacity: 0, y: 15 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.85, opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-4 max-w-sm"
                  >
                    <div className="w-24 h-24 mx-auto rounded-3xl bg-gradient-to-br from-[#6B011B] to-[#8B1E2F] flex items-center justify-center text-white shadow-xl border border-white/20">
                      <Sparkles className="w-12 h-12 text-[#D9A96B]" />
                    </div>
                    <div className="font-serif text-2xl font-bold text-white">
                      Delicate Tissue Wrap
                    </div>
                    <p className="text-xs text-white/70 leading-relaxed">
                      Breathable microfiber modal gently folded into protective blush wrapping. Inspected for hook-and-eye alignment.
                    </p>
                    <div className="inline-block px-3 py-1 bg-white/10 rounded-full text-[11px] text-[#D9A96B] font-mono">
                      ✓ Zero plastic odor · Hand-checked
                    </div>
                  </motion.div>
                )}

                {activeStep === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ scale: 0.85, opacity: 0, y: 15 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.85, opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-4 max-w-sm"
                  >
                    {/* Plain Corrugated Box Mockup */}
                    <div className="w-36 h-28 mx-auto bg-[#8C6239] rounded-2xl shadow-2xl border-2 border-[#A07850] flex flex-col items-center justify-center p-3 relative group">
                      <div className="w-full h-[2px] bg-[#6F4E2E] my-auto" />
                      <div className="text-[10px] uppercase font-mono tracking-widest text-[#F5E6D3] opacity-80">
                        FRAGILE · HANDLE WITH CARE
                      </div>
                      <div className="absolute -top-3 right-3 bg-[#201A1C] text-[#D9A96B] text-[9px] font-bold px-2 py-0.5 rounded border border-[#D9A96B]/40">
                        100% UNBRANDED
                      </div>
                    </div>
                    <div className="font-serif text-2xl font-bold text-white">
                      Plain Brown Box Sealed
                    </div>
                    <p className="text-xs text-white/70 leading-relaxed">
                      Zero lingerie photos, zero brand names. Courier and family members see an ordinary brown cardboard carton.
                    </p>
                    <div className="inline-block px-3 py-1 bg-emerald-950/80 border border-emerald-500/40 rounded-full text-[11px] text-emerald-300 font-semibold">
                      ✓ Total Visual Privacy Guaranteed
                    </div>
                  </motion.div>
                )}

                {activeStep === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ scale: 0.85, opacity: 0, y: 15 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.85, opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-4 max-w-sm"
                  >
                    {/* Courier Waybill Bill Mockup */}
                    <div className="w-56 bg-white text-[#201A1C] rounded-xl p-4 shadow-2xl border border-gray-300 text-left font-mono text-[10px] space-y-1.5">
                      <div className="flex justify-between border-b pb-1">
                        <span className="font-bold">EXPRESS COURIER</span>
                        <span className="text-gray-500">COD SHIPMENT</span>
                      </div>
                      <div className="text-gray-600">
                        Item Description:{' '}
                        <span className="font-bold text-[#6B011B] bg-[#FFF8F8] px-1 py-0.5 rounded">
                          Apparel & Textiles
                        </span>
                      </div>
                      <div className="text-gray-600">
                        Destination: <strong>{selectedCity}, Pakistan</strong>
                      </div>
                      <div className="flex justify-between items-center pt-1 border-t text-[9px] text-emerald-700 font-bold">
                        <span>Lingerie Mention:</span>
                        <span className="bg-emerald-100 px-1 rounded">NONE (0%)</span>
                      </div>
                    </div>
                    <div className="font-serif text-2xl font-bold text-white">
                      Anonymous Waybill Label
                    </div>
                    <p className="text-xs text-white/70 leading-relaxed">
                      The shipment manifest protects your confidentiality. Couriers process it as ordinary clothing fabrics.
                    </p>
                  </motion.div>
                )}

                {activeStep === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ scale: 0.85, opacity: 0, y: 15 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.85, opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="space-y-4 max-w-sm"
                  >
                    <div className="w-24 h-24 mx-auto rounded-3xl bg-[#0E5C3B] flex items-center justify-center text-white shadow-xl border border-emerald-400/40">
                      <Truck className="w-12 h-12 text-white" />
                    </div>
                    <div className="font-serif text-2xl font-bold text-white">
                      Doorstep Cash Handover
                    </div>
                    <p className="text-xs text-white/70 leading-relaxed">
                      Handed directly to you or your designated recipient in {selectedCity} within {cityInfo.transitDays}. Pay cash when satisfied.
                    </p>
                    <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 rounded-full text-[11px] text-[#D9A96B]">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Transit: {cityInfo.transitDays} via TCS / Leopard</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Bottom Step Indicator Bar */}
            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs">
              <div className="flex gap-1.5">
                {[0, 1, 2, 3].map((idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveManualStep(idx)}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      activeStep === idx
                        ? 'w-8 bg-[#D9A96B]'
                        : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Jump to stage ${idx + 1}`}
                  />
                ))}
              </div>
              <span className="text-[#D9A96B] text-[11px] font-semibold">
                {activeStep === 3 ? 'Ready for Delivery' : 'Scroll to advance →'}
              </span>
            </div>
          </div>
        </div>

        {/* Scroll Steps (Right) */}
        <div className="lg:col-span-6 space-y-8 py-4">
          {steps.map((st, i) => {
            const Icon = st.icon;
            const isCurrent = activeStep === i;

            return (
              <motion.div
                key={st.index}
                onClick={() => setActiveManualStep(i)}
                className={`p-6 sm:p-8 rounded-3xl border transition-all duration-500 cursor-pointer ${
                  isCurrent
                    ? 'bg-white/10 border-[#D9A96B] shadow-xl scale-[1.02]'
                    : 'bg-white/5 border-white/10 hover:border-white/20 opacity-70 hover:opacity-100'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center font-serif text-lg font-bold shrink-0 transition-colors ${
                      isCurrent
                        ? 'bg-[#6B011B] text-[#D9A96B] border border-[#D9A96B]/40'
                        : 'bg-white/10 text-white/60'
                    }`}
                  >
                    {st.index}
                  </div>

                  <div className="space-y-2 flex-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] uppercase tracking-wider text-[#D9A96B] font-semibold">
                        {st.subtitle}
                      </span>
                      {isCurrent && (
                        <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-semibold bg-emerald-950/60 px-2 py-0.5 rounded-full border border-emerald-500/30">
                          <CheckCircle2 className="w-3 h-3" />
                          <span>Active View</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-serif text-2xl font-semibold text-white">
                      {st.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-white/70 leading-relaxed">
                      {st.desc}
                    </p>

                    <div className="pt-2 flex items-center gap-2 text-xs font-medium text-white/90">
                      <Icon className="w-4 h-4 text-[#D9A96B] shrink-0" />
                      <span>{st.highlight}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
