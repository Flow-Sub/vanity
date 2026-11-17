import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ShieldCheck, Scissors, Package, Truck, CheckCircle2, ArrowRight, Eye, Layers } from 'lucide-react';
import { PAKISTAN_CITIES } from '../data/products';
import { Link } from 'react-router-dom';
import { STORE_IMAGE_ASSETS } from '../assets/imageUrls';

const PACKAGING_IMAGE = STORE_IMAGE_ASSETS.packagingBox;
const DETAIL_IMAGE = STORE_IMAGE_ASSETS.claraDetail;
const WHITE_BG_IMAGE = STORE_IMAGE_ASSETS.claraWhite;

export const CraftsmanshipAndShippingSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'stitching' | 'shipping'>('stitching');
  const [activeStitchLayer, setActiveStitchLayer] = useState<number>(0);
  const [selectedCity, setSelectedCity] = useState<string>('Karachi');

  const stitchLayers = [
    {
      id: 0,
      title: 'Ultrasonic Bonded Seams',
      subtitle: 'Zero needle perforations for invisible drape under lawn',
      desc: 'Traditional bras use thick, raised thread stitching that creates visible ridge lines under Pakistani lawn and lightweight kurtis. Our cups feature laser-cut, heat-bonded edges that lie completely flat against skin.',
      metric: '0.4mm Edge Thickness',
      highlightArea: 'Top Cup Edge & Neckline',
      color: '#6B011B',
    },
    {
      id: 1,
      title: 'Double-Cushioned Wire Channel',
      subtitle: 'Flexible memory wire that never pokes into the ribcage',
      desc: 'The #1 complaint of women in Pakistan is underwire digging into ribs by 3 PM. We encased our flexible steel underwire in a dual-layer plush brushed fleece casing that flexes smoothly as you move and sit.',
      metric: 'Zero-Poke Guarantee',
      highlightArea: 'Underbust Arch',
      color: '#8B1E2F',
    },
    {
      id: 2,
      title: 'Aerated Micro-Modal Foam',
      subtitle: 'Breathable cellular structure adapted for 40°C humidity',
      desc: 'Imported European bras trap heat in thick polyurethane foam. Vanity.pk custom-molds an ultra-breathable, micro-perforated modal foam that wicks sweat away and dries 3x faster than standard foam.',
      metric: '3x Airflow Permeability',
      highlightArea: 'Inner Cup Center',
      color: '#C89B58',
    },
    {
      id: 3,
      title: 'Powernet Anti-Bulge Wings',
      subtitle: '4-Way stretch brushed microfiber side wings',
      desc: 'Wide, seamless side panels engineered to distribute pressure evenly around the back and underarms, preventing skin bulges while keeping the band firmly anchored without rolling up.',
      metric: '4-Hook Supportive Closure',
      highlightArea: 'Side Wing & Back Band',
      color: '#201A1C',
    },
  ];

  const shippingSteps = [
    {
      step: '01',
      title: 'Confidential Female Quality Check',
      desc: 'Every order is hand-inspected, wrapped in silk tissue, and prepared exclusively by our female fulfillment staff in Karachi.',
      icon: CheckCircle2,
    },
    {
      step: '02',
      title: '100% Plain Unbranded Packaging',
      desc: 'Packed inside an opaque, thick corrugated kraft carton with zero logos, brand names, or transparent windows.',
      icon: Package,
    },
    {
      step: '03',
      title: 'Discreet Courier Manifest Label',
      desc: 'Air waybills strictly categorize contents as "Apparel & Textiles". Courier delivery agents have zero visibility of inner items.',
      icon: ShieldCheck,
    },
    {
      step: '04',
      title: 'Doorstep Cash on Delivery (COD)',
      desc: 'Pay at your door anywhere in Pakistan. Includes 14-day hassle-free size exchange with doorstep reverse pickup.',
      icon: Truck,
    },
  ];

  const currentCityInfo = PAKISTAN_CITIES.find((c) => c.name === selectedCity) || PAKISTAN_CITIES[0];

  return (
    <section className="relative my-20 lg:my-32 max-w-[1440px] mx-auto px-6 overflow-hidden">
      {/* Section Header with Mode Selector */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.25em] text-[#8B1E2F] font-semibold">
            <Sparkles className="w-4 h-4 text-[#C89B58]" />
            <span>Behind The Scenes · Engineered in Pakistan</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium text-[#201A1C]">
            Craftsmanship <em className="text-[#8B1E2F] italic font-serif">&</em> Discretion
          </h2>
          <p className="text-sm text-[#7A6366] max-w-xl">
            Explore the precision anatomical stitching engineered for South Asian silhouettes, or track our 100% discreet packaging journey from our Karachi hub to your doorstep.
          </p>
        </div>

        {/* Interactive Mode Toggle */}
        <div className="flex items-center p-1.5 bg-white rounded-2xl border border-[#6B011B]/15 shadow-sm">
          <button
            onClick={() => setActiveTab('stitching')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'stitching'
                ? 'bg-[#6B011B] text-white shadow-md'
                : 'text-[#7A6366] hover:text-[#201A1C]'
            }`}
          >
            <Scissors className="w-4 h-4" />
            <span>Anatomical Stitching</span>
          </button>
          <button
            onClick={() => setActiveTab('shipping')}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
              activeTab === 'shipping'
                ? 'bg-[#6B011B] text-white shadow-md'
                : 'text-[#7A6366] hover:text-[#201A1C]'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>Discreet Shipping</span>
          </button>
        </div>
      </div>

      {/* Mode 1: Anatomical Stitching Architecture */}
      <AnimatePresence mode="wait">
        {activeTab === 'stitching' ? (
          <motion.div
            key="stitching"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white p-8 md:p-12 rounded-[2.5rem] border border-[#6B011B]/15 shadow-xl"
          >
            {/* Left: Interactive Layer Selectors */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#7A6366] font-semibold block">
                Click a layer to inspect anatomical engineering:
              </span>

              <div className="space-y-3">
                {stitchLayers.map((layer, idx) => {
                  const isSelected = activeStitchLayer === idx;
                  return (
                    <motion.div
                      key={layer.id}
                      onClick={() => setActiveStitchLayer(idx)}
                      whileHover={{ x: 4 }}
                      className={`cursor-pointer p-4 rounded-2xl border transition-all duration-300 ${
                        isSelected
                          ? 'bg-[#FFF8F8] border-[#6B011B] shadow-sm ring-1 ring-[#6B011B]/20'
                          : 'bg-white border-[#6B011B]/10 hover:border-[#6B011B]/30'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2.5">
                          <span
                            className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center transition-colors ${
                              isSelected
                                ? 'bg-[#6B011B] text-white'
                                : 'bg-[#FFF8F8] text-[#7A6366]'
                            }`}
                          >
                            0{idx + 1}
                          </span>
                          <h4 className="font-serif text-base font-semibold text-[#201A1C]">
                            {layer.title}
                          </h4>
                        </div>
                        <span className="text-[11px] font-semibold text-[#8B1E2F] bg-white px-2.5 py-0.5 rounded-full border border-[#6B011B]/10">
                          {layer.metric}
                        </span>
                      </div>

                      <p className="text-xs text-[#7A6366] pl-8 leading-relaxed">
                        {layer.subtitle}
                      </p>

                      {isSelected && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          className="mt-3 pt-3 border-t border-[#6B011B]/10 pl-8 text-xs text-[#201A1C] leading-relaxed"
                        >
                          {layer.desc}
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              <div className="pt-2 flex items-center justify-between">
                <Link
                  to="/shop?category=padded-tshirt"
                  className="px-6 py-3 rounded-full bg-[#6B011B] hover:bg-[#8B1E2F] text-white text-xs font-semibold tracking-wider uppercase transition-colors inline-flex items-center gap-2 shadow-md shadow-[#6B011B]/15"
                >
                  <span>Shop Seamless Styles</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
                <span className="text-xs text-[#7A6366] italic">
                  Tested over 45,000+ wears
                </span>
              </div>
            </div>

            {/* Right: Dynamic Macro Visual with Animated Overlay Indicator */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#6B011B]/15 shadow-2xl bg-[#FFF8F8] group">
                <img
                  src={activeStitchLayer === 1 || activeStitchLayer === 3 ? DETAIL_IMAGE : WHITE_BG_IMAGE}
                  alt={stitchLayers[activeStitchLayer].title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                />

                {/* Floating Inspection Card */}
                <motion.div
                  key={activeStitchLayer}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                  className="absolute bottom-5 left-5 right-5 bg-white/95 backdrop-blur-md p-4 rounded-2xl border border-[#6B011B]/15 shadow-xl"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="uppercase font-semibold tracking-wider text-[#8B1E2F]">
                      Target Zone: {stitchLayers[activeStitchLayer].highlightArea}
                    </span>
                    <span className="text-[10px] text-[#0E5C3B] font-bold bg-emerald-50 px-2 py-0.5 rounded-sm">
                      Passed Stress Test
                    </span>
                  </div>
                  <div className="font-serif text-lg font-bold text-[#201A1C]">
                    {stitchLayers[activeStitchLayer].title}
                  </div>
                  <p className="text-xs text-[#7A6366] mt-0.5 line-clamp-2">
                    {stitchLayers[activeStitchLayer].desc}
                  </p>
                </motion.div>
              </div>
            </div>
          </motion.div>
        ) : (
          /* Mode 2: The Discreet Pakistan Shipping Journey */
          <motion.div
            key="shipping"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-white p-8 md:p-12 rounded-[2.5rem] border border-[#6B011B]/15 shadow-xl"
          >
            {/* Left: Plain Box Hero Visual */}
            <div className="lg:col-span-6 relative space-y-4">
              <div className="relative aspect-[4/3] rounded-3xl overflow-hidden border border-[#6B011B]/15 shadow-2xl bg-[#FFF8F8]">
                <img
                  src={PACKAGING_IMAGE}
                  alt="100% Plain Unbranded Cardboard Packaging"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />

                {/* Plain Box Callout */}
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <div className="inline-flex items-center gap-1.5 text-xs text-[#D9A96B] uppercase font-bold tracking-wider">
                    <ShieldCheck className="w-4 h-4" />
                    <span>Real Unmarked Outer Box</span>
                  </div>
                  <h3 className="font-serif text-2xl font-medium">
                    What your courier sees: A plain brown box.
                  </h3>
                  <p className="text-xs text-white/80 leading-relaxed">
                    Zero lingerie mention. The shipping manifest reads strictly: "Apparel & Textiles".
                  </p>
                </div>
              </div>

              {/* City Transit Simulator */}
              <div className="p-4 rounded-2xl bg-[#FFF8F8] border border-[#6B011B]/15 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-semibold text-[#201A1C]">
                    Check Transit Time to Your City:
                  </span>
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="bg-white border border-[#6B011B]/20 rounded-lg px-2.5 py-1 text-xs text-[#201A1C] focus:outline-none focus:border-[#6B011B]"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} ({c.province})
                      </option>
                    ))}
                  </select>
                </div>
                <div className="flex items-center justify-between text-xs text-[#7A6366] pt-1 border-t border-[#6B011B]/10">
                  <span>Courier: TCS / Leopards COD</span>
                  <span className="font-serif font-bold text-[#6B011B]">
                    {currentCityInfo.transitDays} Doorstep Delivery
                  </span>
                </div>
              </div>
            </div>

            {/* Right: 4-Step Journey Timeline */}
            <div className="lg:col-span-6 space-y-4">
              <span className="text-xs uppercase tracking-widest text-[#7A6366] font-semibold block">
                The 4-Stage Privacy Protocol:
              </span>

              <div className="space-y-3">
                {shippingSteps.map((step) => {
                  const IconComponent = step.icon;
                  return (
                    <div
                      key={step.step}
                      className="p-4 rounded-2xl border border-[#6B011B]/10 bg-[#FFF8F8] hover:bg-white hover:border-[#6B011B]/30 transition-all duration-300 flex items-start gap-4"
                    >
                      <div className="w-10 h-10 rounded-xl bg-[#6B011B] text-white flex items-center justify-center shrink-0 shadow-sm">
                        <IconComponent className="w-5 h-5 text-[#D9A96B]" />
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-[#8B1E2F]">
                            {step.step}
                          </span>
                          <h4 className="font-serif text-base font-semibold text-[#201A1C]">
                            {step.title}
                          </h4>
                        </div>
                        <p className="text-xs text-[#7A6366] leading-relaxed">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="pt-2 flex items-center justify-between text-xs text-[#7A6366]">
                <div className="flex items-center gap-2 text-[#0E5C3B] font-semibold">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% Privacy & Discreet COD Guaranteed</span>
                </div>
                <Link
                  to="/shop"
                  className="text-xs font-semibold uppercase tracking-wider text-[#6B011B] hover:text-[#8B1E2F] underline"
                >
                  Shop with Confidence &rarr;
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
