import React, { useState } from 'react';
import { Ruler, Check, HelpCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

export const SizeGuidePage: React.FC = () => {
  const [underbust, setUnderbust] = useState<number>(31);
  const [bust, setBust] = useState<number>(34);

  // Bra Calculation Math
  // Band calculation: if underbust is odd, add 5; if even, add 4 (or standard rounding)
  const calculateBand = (ub: number): number => {
    const rounded = Math.round(ub);
    return rounded % 2 === 0 ? rounded + 4 : rounded + 5;
  };

  const calculatedBand = calculateBand(underbust);
  const diff = Math.max(0, Math.round(bust - calculatedBand));

  const cupMap: { [key: number]: string } = {
    0: 'AA',
    1: 'A',
    2: 'B',
    3: 'C',
    4: 'D',
    5: 'DD',
    6: 'E',
  };

  const calculatedCup = cupMap[diff] || (diff > 6 ? 'E+' : 'A');
  const finalSize = `${calculatedBand}${calculatedCup}`;

  // Sister sizes
  const cupsList = ['AA', 'A', 'B', 'C', 'D', 'DD', 'E'];
  const curCupIdx = cupsList.indexOf(calculatedCup);
  const sisterTight = curCupIdx < cupsList.length - 1 ? `${calculatedBand - 2}${cupsList[curCupIdx + 1]}` : null;
  const sisterLoose = curCupIdx > 0 ? `${calculatedBand + 2}${cupsList[curCupIdx - 1]}` : null;

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-10 space-y-16">
      {/* Page Header */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8B1E2F] font-semibold">
          <Ruler className="w-4 h-4" />
          <span>Pakistan Sizing Standard</span>
        </div>
        <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#201A1C]">
          The Definitive Bra <em className="text-[#8B1E2F] italic">Fit Guide</em>
        </h1>
        <p className="text-sm text-[#7A6366] leading-relaxed">
          Measuring yourself at home takes under 2 minutes. Follow our accurate 2-step method to discover your true size and sister sizes.
        </p>
      </div>

      {/* Step by Step Measurement Instructions */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-3xl border border-[#6B011B]/15 shadow-sm space-y-4">
          <div className="w-8 h-8 rounded-full bg-[#6B011B] text-white flex items-center justify-center font-serif text-lg font-bold">
            1
          </div>
          <h3 className="font-serif text-2xl font-semibold text-[#201A1C]">
            Step 1: Measure Your Underbust (Ribcage)
          </h3>
          <p className="text-xs text-[#7A6366] leading-relaxed">
            Stand straight without a bra or wearing a thin unpadded bra. Wrap a measuring tape snugly around your ribcage directly beneath your breasts. Ensure the tape is level around your back and parallel to the floor. Pull it comfortably snug.
          </p>
          <div className="p-3 bg-[#FFF8F8] rounded-xl border border-[#6B011B]/10 text-xs text-[#6B011B] font-medium">
            💡 Tip: If you get an odd number like 31 inches, our calculator automatically adapts for the standard band fit!
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-[#6B011B]/15 shadow-sm space-y-4">
          <div className="w-8 h-8 rounded-full bg-[#6B011B] text-white flex items-center justify-center font-serif text-lg font-bold">
            2
          </div>
          <h3 className="font-serif text-2xl font-semibold text-[#201A1C]">
            Step 2: Measure Your Fullest Bust
          </h3>
          <p className="text-xs text-[#7A6366] leading-relaxed">
            Wrap the tape around the fullest part of your chest (across the nipples). Keep the tape gently resting against your body without pressing into the tissue or compressing the breasts. Breathe out normally.
          </p>
          <div className="p-3 bg-[#FFF8F8] rounded-xl border border-[#6B011B]/10 text-xs text-[#6B011B] font-medium">
            💡 Tip: Difference between Bust and Band determines cup size: 1" = A, 2" = B, 3" = C, 4" = D.
          </div>
        </div>
      </div>

      {/* Live Calculator Section */}
      <div className="bg-[#201A1C] text-[#FFF8F8] p-8 md:p-12 rounded-[2.5rem] shadow-2xl relative overflow-hidden">
        <div className="max-w-3xl mx-auto space-y-8 relative z-10">
          <div className="text-center">
            <span className="text-xs uppercase tracking-widest text-[#D9A96B] font-semibold">
              Live Interactive Calculator
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-white font-medium mt-1">
              Enter your measurements (in inches)
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 bg-white/5 p-6 rounded-2xl border border-white/10">
            {/* Underbust Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white/80 uppercase font-medium">1. Underbust Ribcage:</span>
                <span className="font-serif text-xl font-bold text-[#D9A96B] tabular-nums">{underbust}" inches</span>
              </div>
              <input
                type="range"
                min="26"
                max="44"
                step="0.5"
                value={underbust}
                onChange={(e) => setUnderbust(parseFloat(e.target.value))}
                className="w-full accent-[#D9A96B] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/50 font-mono">
                <span>26 in</span>
                <span>44 in</span>
              </div>
            </div>

            {/* Bust Slider */}
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="text-white/80 uppercase font-medium">2. Fullest Bust:</span>
                <span className="font-serif text-xl font-bold text-[#D9A96B] tabular-nums">{bust}" inches</span>
              </div>
              <input
                type="range"
                min="28"
                max="50"
                step="0.5"
                value={bust}
                onChange={(e) => setBust(parseFloat(e.target.value))}
                className="w-full accent-[#D9A96B] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-white/50 font-mono">
                <span>28 in</span>
                <span>50 in</span>
              </div>
            </div>
          </div>

          {/* Results Output */}
          <div className="bg-[#6B011B] p-8 rounded-3xl border border-[#D9A96B]/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-xl">
            <div className="text-center sm:text-left">
              <span className="text-xs uppercase tracking-widest text-[#D9A96B] font-semibold">
                Your Calculated Size
              </span>
              <div className="font-serif text-5xl font-bold text-white mt-1 tracking-tight">
                {finalSize}
              </div>
              <div className="text-xs text-white/80 mt-2">
                Sister sizes to also try:{' '}
                <strong className="text-[#D9A96B] font-semibold">
                  {[sisterTight, sisterLoose].filter(Boolean).join(' or ') || 'None'}
                </strong>
              </div>
            </div>

            <Link
              to={`/shop?size=${finalSize}`}
              className="px-8 py-4 rounded-full bg-[#D9A96B] hover:bg-[#E4BA7D] text-[#201A1C] text-xs font-bold uppercase tracking-wider transition-all shadow-lg inline-flex items-center gap-2 shrink-0"
            >
              <span>Shop All {finalSize} Bras</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Sister Size Chart Explanation */}
      <div id="sister-sizes" className="bg-white p-8 md:p-12 rounded-3xl border border-[#6B011B]/15 shadow-sm space-y-6">
        <div>
          <span className="text-xs uppercase tracking-[0.2em] text-[#8B1E2F] font-semibold">
            Fitting Secrets
          </span>
          <h2 className="font-serif text-3xl font-medium text-[#201A1C] mt-1">
            The Sister Size Matrix
          </h2>
          <p className="text-xs text-[#7A6366] mt-1.5 max-w-2xl leading-relaxed">
            Bras on the same diagonal row have identical cup volume! If a 34B feels too tight around your ribcage, you don't need a bigger cup; you need <strong>36A</strong> (same cup, looser band).
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left border-collapse border border-gray-200">
            <thead>
              <tr className="bg-[#FFF8F8] text-[#6B011B] uppercase tracking-wider font-semibold border-b border-gray-200">
                <th className="p-3 border-r border-gray-200">Band Size</th>
                <th className="p-3 border-r border-gray-200">Cup A</th>
                <th className="p-3 border-r border-gray-200">Cup B</th>
                <th className="p-3 border-r border-gray-200">Cup C</th>
                <th className="p-3 border-r border-gray-200">Cup D</th>
                <th className="p-3">Cup DD</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 font-mono text-[#201A1C]">
              <tr className="hover:bg-[#FFF8F8]">
                <td className="p-3 font-bold border-r border-gray-200 bg-gray-50">32</td>
                <td className="p-3 border-r border-gray-200">32A</td>
                <td className="p-3 border-r border-gray-200 bg-[#F6E3E6]/40 font-semibold text-[#6B011B]">32B</td>
                <td className="p-3 border-r border-gray-200 bg-[#D9A96B]/20 font-semibold text-[#201A1C]">32C</td>
                <td className="p-3 border-r border-gray-200">32D</td>
                <td className="p-3">32DD</td>
              </tr>
              <tr className="hover:bg-[#FFF8F8]">
                <td className="p-3 font-bold border-r border-gray-200 bg-gray-50">34</td>
                <td className="p-3 border-r border-gray-200 bg-[#F6E3E6]/40 font-semibold text-[#6B011B]">34A</td>
                <td className="p-3 border-r border-gray-200 bg-[#D9A96B]/20 font-semibold text-[#201A1C]">34B</td>
                <td className="p-3 border-r border-gray-200">34C</td>
                <td className="p-3 border-r border-gray-200">34D</td>
                <td className="p-3">34DD</td>
              </tr>
              <tr className="hover:bg-[#FFF8F8]">
                <td className="p-3 font-bold border-r border-gray-200 bg-gray-50">36</td>
                <td className="p-3 border-r border-gray-200">36A</td>
                <td className="p-3 border-r border-gray-200">36B</td>
                <td className="p-3 border-r border-gray-200">36C</td>
                <td className="p-3 border-r border-gray-200">36D</td>
                <td className="p-3">36DD</td>
              </tr>
              <tr className="hover:bg-[#FFF8F8]">
                <td className="p-3 font-bold border-r border-gray-200 bg-gray-50">38</td>
                <td className="p-3 border-r border-gray-200">38A</td>
                <td className="p-3 border-r border-gray-200">38B</td>
                <td className="p-3 border-r border-gray-200">38C</td>
                <td className="p-3 border-r border-gray-200">38D</td>
                <td className="p-3">38DD</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Common Fit Problems Diagnostician */}
      <div className="space-y-6">
        <h2 className="font-serif text-3xl font-medium text-[#201A1C] text-center">
          Troubleshooting Your Current Bra
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-[#6B011B]/10 shadow-xs space-y-2">
            <h4 className="font-serif text-base font-semibold text-[#6B011B]">
              Band Riding Up Your Back?
            </h4>
            <p className="text-xs text-[#7A6366] leading-relaxed">
              Your band is too loose! 80% of support should come from the band, not shoulder straps. Go down 1 band size and up 1 cup size (e.g. from 36B to 34C).
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#6B011B]/10 shadow-xs space-y-2">
            <h4 className="font-serif text-base font-semibold text-[#6B011B]">
              Cups Gaping or Wrinkling?
            </h4>
            <p className="text-xs text-[#7A6366] leading-relaxed">
              The cups have too much empty volume. Try 1 cup size down (e.g. 34C to 34B) or switch to a demi-cup / plunge style like our Clara bra.
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-[#6B011B]/10 shadow-xs space-y-2">
            <h4 className="font-serif text-base font-semibold text-[#6B011B]">
              Breast Tissue Spilling Over?
            </h4>
            <p className="text-xs text-[#7A6366] leading-relaxed">
              You're experiencing "quad-boob" which means the cup is too small. Move up one cup size immediately (e.g. from 34B to 34C) for a seamless look under lawn suits.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
