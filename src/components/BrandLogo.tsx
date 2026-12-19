import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AdminDataManager, BrandSettings, DEFAULT_BRAND_SETTINGS } from '../lib/supabase';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  className?: string;
  showTagline?: boolean;
  linkToHome?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ 
  variant = 'dark', 
  className = '',
  showTagline = false,
  linkToHome = true
}) => {
  const isLight = variant === 'light';
  const [imgError, setImgError] = useState(false);
  const [settings, setSettings] = useState<BrandSettings>(() => AdminDataManager.getBrandSettings());

  useEffect(() => {
    // Sync with AdminDataManager on mount
    setSettings(AdminDataManager.getBrandSettings());

    // Listen for live logo updates dispatched strictly from the Admin Dashboard
    const handleUpdate = (e: Event) => {
      const ce = e as CustomEvent<{ type: string; payload?: BrandSettings }>;
      if (ce.detail?.type === 'brand_settings') {
        const fresh = AdminDataManager.getBrandSettings();
        setSettings(fresh);
        setImgError(false); // reset image error state on new logo URL
      }
    };

    window.addEventListener('vanity_data_updated', handleUpdate);
    return () => window.removeEventListener('vanity_data_updated', handleUpdate);
  }, []);

  const logoUrl = settings.logoUrl || DEFAULT_BRAND_SETTINGS.logoUrl;
  const brandName = settings.logoText || 'Vanity';
  const tagline = settings.tagline || '.pk';

  const logoElement = (
    <div className={`relative flex items-center ${className}`}>
      {settings.logoType === 'image' && !imgError ? (
        <img
          key={logoUrl} // force reload on URL change
          src={logoUrl}
          alt={`${brandName} Lingerie`}
          onError={() => setImgError(true)}
          className={`h-9 sm:h-10 w-auto max-w-[120px] sm:max-w-[180px] object-contain transition-all duration-300 group-hover:brightness-105 drop-shadow-xs ${
            isLight ? 'brightness-110 drop-shadow-[0_2px_8px_rgba(255,255,255,0.2)]' : ''
          }`}
        />
      ) : (
        /* Typographic Vanity Mark (or fallback if image fails) */
        <div className="flex items-center">
          {settings.customFont === 'serif' ? (
            <span 
              className={`font-serif tracking-tight font-bold text-2xl sm:text-3xl ${
                isLight ? 'text-white' : 'text-[#6B011B]'
              }`}
              style={{ letterSpacing: '0.04em' }}
            >
              {brandName.toUpperCase()}
            </span>
          ) : settings.customFont === 'monogram' ? (
            <div className="flex items-center gap-2">
              <span className={`w-8 h-8 rounded-full border flex items-center justify-center font-serif italic font-bold text-lg ${
                isLight ? 'border-white/40 text-[#D9A96B]' : 'border-[#6B011B]/40 text-[#6B011B]'
              }`}>
                V
              </span>
              <span className={`font-serif tracking-widest text-base sm:text-lg uppercase font-semibold ${
                isLight ? 'text-white' : 'text-[#201A1C]'
              }`}>
                {brandName}
              </span>
            </div>
          ) : settings.customFont === 'sans' ? (
            <span 
              className={`font-sans tracking-[0.2em] font-extrabold text-xl sm:text-2xl uppercase ${
                isLight ? 'text-white' : 'text-[#201A1C]'
              }`}
            >
              {brandName}
            </span>
          ) : (
            /* Default signature romantic cursive script */
            <span 
              className="font-serif italic font-bold text-3xl tracking-tight text-[#E31E24] -rotate-6 transform inline-block"
              style={{
                fontFamily: '"Playfair Display", "Brush Script MT", cursive',
                textShadow: isLight ? '0 1px 4px rgba(255,255,255,0.2)' : '0 1px 2px rgba(0,0,0,0.1)'
              }}
            >
              {brandName}<sup className="text-xs font-sans not-italic text-[#E31E24] ml-0.5">®</sup>
            </span>
          )}
        </div>
      )}

      {/* .pk indicator badge */}
      {settings.showTagline && (
        <span className={`text-[13px] font-sans font-semibold tracking-wider ml-1 self-end mb-1 ${
          isLight ? 'text-[#D9A96B]' : 'text-[#6B011B]'
        }`}>
          {tagline}
        </span>
      )}

      {showTagline && (
        <span className={`hidden sm:inline-block text-[9px] tracking-[0.25em] uppercase font-sans border-l border-current pl-2.5 ml-1.5 self-center ${
          isLight ? 'text-white/60 border-white/20' : 'text-[#7A6366] border-[#6B011B]/20'
        }`}>
          Pakistan
        </span>
      )}
    </div>
  );

  if (!linkToHome) {
    return <div className="select-none">{logoElement}</div>;
  }

  return (
    <Link 
      to="/" 
      className="group inline-flex items-center gap-2 select-none transition-transform duration-300 hover:scale-[1.02]"
      title={`${brandName} Pakistan Official Store`}
    >
      {logoElement}
    </Link>
  );
};
