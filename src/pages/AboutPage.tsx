import React from 'react';
import { ShieldCheck, Heart, Sparkles, CheckCircle2, Lock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { STORE_IMAGE_ASSETS } from '../assets/imageUrls';

export const AboutPage: React.FC = () => {
  return (
    <div className="max-w-[1440px] mx-auto px-6 py-10 space-y-20 pb-20">
      {/* Editorial Story Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#8B1E2F] font-semibold">
            <Sparkles className="w-4 h-4 text-[#C89B58]" />
            <span>Our Origin & Purpose</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#201A1C] leading-[1.1]">
            Redefining intimates <br />
            <em className="text-[#8B1E2F] italic">for modern Pakistani women.</em>
          </h1>

          <p className="text-base text-[#7A6366] leading-relaxed">
            For generations, shopping for bras and lingerie in Pakistan meant hurried visits to cramped bazaars, dealing with awkward interactions across counters with male shopkeepers, and having zero privacy to check sizing or cup shape.
          </p>

          <p className="text-base text-[#7A6366] leading-relaxed">
            Vanity.pk was born in Karachi to change this narrative completely. We believe every woman deserves effortless access to luxury fabrics, correct anatomical support, and absolute discretion from browsing to doorstep delivery.
          </p>

          <div className="pt-2">
            <Link
              to="/shop"
              className="px-8 py-3.5 rounded-full bg-[#6B011B] hover:bg-[#8B1E2F] text-white text-xs font-semibold tracking-wider uppercase transition-colors inline-flex items-center gap-2 shadow-lg shadow-[#6B011B]/20"
            >
              <span>Explore The Collection</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-w-0">
          <div className="rounded-[2.5rem] overflow-hidden bg-[#F3E2D2] p-3 sm:p-4 shadow-2xl border border-[#6B011B]/15">
            <img
              src={STORE_IMAGE_ASSETS.brandStoryBurgundy}
              alt="Redefining intimates in burgundy and lace, by Vanity"
              referrerPolicy="no-referrer"
              className="block h-auto w-full rounded-[1.75rem] object-contain"
            />
          </div>
        </div>
      </div>

      {/* Discretion & Packaging Standard */}
      <div className="bg-white p-8 md:p-14 rounded-[2.5rem] border border-[#6B011B]/15 shadow-sm space-y-8">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8B1E2F] font-semibold">
            Our Ironclad Promise
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#201A1C] mt-1">
            100% Discreet Packaging
          </h2>
          <p className="text-sm text-[#7A6366] mt-2 leading-relaxed">
            Privacy is our foremost design principle. We understand the sensitivities of Pakistani households and family living environments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
          <div className="p-6 rounded-2xl bg-[#FFF8F8] border border-[#6B011B]/10 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#6B011B]/10 flex items-center justify-center text-[#6B011B]">
              <Lock className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-semibold text-[#201A1C]">
              Plain Brown Cartons
            </h4>
            <p className="text-xs text-[#7A6366] leading-relaxed">
              Every parcel is shipped in a generic, opaque, unprinted corrugated box with no transparent windows or branded tape.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FFF8F8] border border-[#6B011B]/10 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#6B011B]/10 flex items-center justify-center text-[#6B011B]">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-semibold text-[#201A1C]">
              Zero Lingerie Mentions
            </h4>
            <p className="text-xs text-[#7A6366] leading-relaxed">
              Courier air waybills and shipping labels mention "Apparel & Textiles" as the item category. Courier riders cannot view the contents.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-[#FFF8F8] border border-[#6B011B]/10 space-y-3">
            <div className="w-10 h-10 rounded-full bg-[#6B011B]/10 flex items-center justify-center text-[#6B011B]">
              <Heart className="w-5 h-5" />
            </div>
            <h4 className="font-serif text-lg font-semibold text-[#201A1C]">
              Female-Led Care
            </h4>
            <p className="text-xs text-[#7A6366] leading-relaxed">
              Our customer service team is 100% female. You can discuss cup sizing, fitting issues, or order exchanges with total peace of mind.
            </p>
          </div>
        </div>
      </div>

      {/* Sourcing & Climate Adaptation */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-4">
          <span className="text-xs uppercase tracking-[0.2em] text-[#8B1E2F] font-semibold">
            Fabric Engineering
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#201A1C]">
            Engineered for 40°C Heat & Lawn Fabrics
          </h2>
          <p className="text-xs text-[#7A6366] leading-relaxed">
            Bras imported from cold European or American climates often use thick, stifling foam that traps heat and sweat, causing chafing in Pakistani summers.
          </p>
          <p className="text-xs text-[#7A6366] leading-relaxed">
            At Vanity.pk, we custom-source long-staple combed cotton, micro-modal, and breathable cellular mesh linings that allow air to circulate freely. Moreover, our seam structures are heat-pressed to remain invisible under delicate chiffon, silk, and lawn kurtas.
          </p>
        </div>

        <div id="exchange" className="bg-[#201A1C] text-white p-8 rounded-3xl space-y-4 border border-[#6B011B]/30 scroll-mt-24">
          <h3 className="font-serif text-2xl font-semibold text-[#D9A96B]">
            Doorstep Exchanges Across Pakistan
          </h3>
          <p className="text-xs text-white/70 leading-relaxed">
            We know buying intimate wear online requires confidence. If your bra size does not feel 100% right within 14 days, contact our WhatsApp support. We will send the replacement size right to your door with a simple courier exchange.
          </p>
          <div className="pt-2">
            <Link
              to="/size-guide"
              className="text-xs uppercase tracking-wider text-[#D9A96B] font-semibold underline hover:text-[#E4BA7D]"
            >
              Check the Size & Sister Size Guide &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
