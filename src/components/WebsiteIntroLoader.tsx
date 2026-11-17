import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BrandLogo } from './BrandLogo';

export const WebsiteIntroLoader: React.FC = () => {
  const [isVisible, setIsVisible] = useState<boolean>(() => {
    // Only show once per session for maximum user friendliness
    const hasSeenIntro = sessionStorage.getItem('vanity_intro_seen');
    return !hasSeenIntro;
  });

  const [phase, setPhase] = useState<'logo' | 'exit'>('logo');

  useEffect(() => {
    if (!isVisible) return;

    // After 850ms, trigger exit curtain
    const timer1 = setTimeout(() => {
      setPhase('exit');
    }, 850);

    // After 1400ms, remove completely
    const timer2 = setTimeout(() => {
      setIsVisible(false);
      sessionStorage.setItem('vanity_intro_seen', 'true');
    }, 1450);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        animate={phase === 'exit' ? { y: '-100%', opacity: 0.95 } : { y: 0, opacity: 1 }}
        transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#FFF8F8] text-[#201A1C] select-none"
      >
        {/* Soft luxury background gradient */}
        <div className="absolute inset-0 bg-radial from-[#F6E3E6]/60 via-[#FFF8F8] to-[#FFF8F8] pointer-events-none" />

        {/* Content Box */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 15 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 1.05, opacity: 0, y: -20 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 flex flex-col items-center text-center px-6"
        >
          {/* Authentic Logo (Directly synced with Admin Dashboard Brand Governance) */}
          <div className="relative mb-4 flex items-center justify-center scale-110">
            <BrandLogo linkToHome={false} />
          </div>

          {/* Animated Gold Line */}
          <div className="w-24 h-[1.5px] bg-[#D9A96B] my-2 relative overflow-hidden">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '100%' }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
              className="w-1/2 h-full bg-white/80"
            />
          </div>

          {/* Tagline */}
          <p className="text-[11px] font-sans uppercase tracking-[0.25em] text-[#7A6366] mt-2">
            Comfort That Fits Pakistan · Discreet Luxury
          </p>
        </motion.div>

        {/* Quick skip in corner */}
        <button
          onClick={() => {
            setIsVisible(false);
            sessionStorage.setItem('vanity_intro_seen', 'true');
          }}
          className="absolute bottom-8 text-[10px] uppercase tracking-widest text-[#7A6366]/60 hover:text-[#6B011B] transition-colors"
        >
          Skip Intro
        </button>
      </motion.div>
    </AnimatePresence>
  );
};
