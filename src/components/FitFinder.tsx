import React, { useState } from 'react';
import { Ruler, Sparkles, Check, HelpCircle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';

interface FitFinderProps {
  compact?: boolean;
}

export const FitFinder: React.FC<FitFinderProps> = ({ compact = false }) => {
  const [band, setBand] = useState<number>(34);
  const [cup, setCup] = useState<string>('B');

  const bands = [30, 32, 34, 36, 38, 40, 42];
  const cups = ['A', 'B', 'C', 'D', 'DD'];

  const cupIndex = cups.indexOf(cup);
  const sisterTight = cupIndex < cups.length - 1 ? `${band - 2}${cups[cupIndex + 1]}` : null;
  const sisterLoose = cupIndex > 0 ? `${band + 2}${cups[cupIndex - 1]}` : null;

  return (
    <div className={`rounded-3xl bg-[#201A1C] text-[#FFF8F8] p-4 sm:p-8 md:p-12 relative overflow-hidden shadow-2xl ${compact ? '' : 'my-6 sm:my-12'}`}>
      {/* Background glow */}
      <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#6B011B]/40 blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-80 h-80 rounded-full bg-[#8B1E2F]/20 blur-3xl pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Instructions */}
        <div className="lg:col-span-6 space-y-4">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#D9A96B] font-medium">
            <Ruler className="w-4 h-4" />
            <span>Interactive Size Guide</span>
          </div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl leading-tight font-medium">
            Find your <em className="text-[#D9A96B] italic font-serif">true</em> fit.
          </h2>
          <p className="text-white/70 text-sm md:text-base leading-relaxed">
            Over 80% of women in Pakistan wear the wrong bra size without realizing it. Select your closest band and cup measurements to reveal your recommended size and alternative sister sizes.
          </p>

          <div className="pt-2 flex flex-col gap-2 text-xs text-white/60">
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#D9A96B]" />
              <span>Free 14-day exchange if your size doesn't feel perfect</span>
            </div>
            <div className="flex items-center gap-2">
              <Check className="w-3.5 h-3.5 text-[#D9A96B]" />
              <span>Female fitting consultants available via confidential chat</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Chips & Output */}
        <div className="min-w-0 lg:col-span-6 bg-white/5 p-4 sm:p-6 md:p-8 rounded-2xl border border-white/10 backdrop-blur-md space-y-6">
          {/* Band Size Picker */}
          <div>
            <div className="flex justify-between items-center mb-2.5">
              <label className="text-xs uppercase tracking-wider text-white/80 font-medium">
                1. Select Band Size (Underbust)
              </label>
              <span className="text-xs text-[#D9A96B] font-mono">{band} inches</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {bands.map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => setBand(b)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                    band === b
                      ? 'bg-[#D9A96B] text-[#201A1C] font-bold shadow-md scale-105'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          {/* Cup Size Picker */}
          <div>
            <div className="flex justify-between items-center mb-2.5">
              <label className="text-xs uppercase tracking-wider text-white/80 font-medium">
                2. Select Cup Size (Bust Fullness)
              </label>
              <span className="text-xs text-[#D9A96B] font-mono">Cup {cup}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {cups.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCup(c)}
                  className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                    cup === c
                      ? 'bg-[#D9A96B] text-[#201A1C] font-bold shadow-md scale-105'
                      : 'bg-white/10 text-white hover:bg-white/20'
                  }`}
                >
                  Cup {c}
                </button>
              ))}
            </div>
          </div>

          {/* Output Card */}
          <div className="bg-[#6B011B]/40 p-5 rounded-xl border border-[#D9A96B]/30 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-[11px] uppercase tracking-wider text-[#D9A96B] block">
                Recommended Primary Size
              </span>
              <motion.div
                key={`${band}${cup}`}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                className="font-serif text-4xl font-bold text-white tracking-wide mt-0.5 inline-block"
              >
                {band}{cup}
              </motion.div>
              <div className="text-xs text-white/70 mt-1">
                Sister sizes:{' '}
                <strong className="text-[#D9A96B]">
                  {[sisterTight, sisterLoose].filter(Boolean).join(' or ') || 'None available'}
                </strong>
              </div>
            </div>

            <Link
              to={`/shop?size=${band}${cup}`}
              className="px-5 py-2.5 rounded-full bg-[#D9A96B] hover:bg-[#E4BA7D] text-[#201A1C] text-xs font-semibold tracking-wider uppercase transition-colors shrink-0 flex items-center gap-1.5"
            >
              <span>Shop {band}{cup}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
