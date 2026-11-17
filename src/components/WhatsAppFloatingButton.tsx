import React, { useState } from 'react';
import { X } from 'lucide-react';

const WhatsAppIcon: React.FC<{ className?: string }> = ({ className }) => (
  <svg
    viewBox="0 0 24 24"
    className={className}
    aria-hidden="true"
    fill="currentColor"
  >
    <path d="M12.04 2a9.84 9.84 0 0 0-8.43 14.91L2 22l5.22-1.57A9.92 9.92 0 1 0 12.04 2Zm0 17.82a8.03 8.03 0 0 1-4.09-1.12l-.29-.17-3.1.93.96-3.02-.19-.31a7.8 7.8 0 0 1-1.21-4.18 7.92 7.92 0 1 1 7.92 7.87Zm4.35-5.93c-.24-.12-1.41-.69-1.63-.77-.22-.08-.38-.12-.54.12-.16.24-.62.77-.76.93-.14.16-.28.18-.52.06-.24-.12-1-.37-1.91-1.18a7.14 7.14 0 0 1-1.32-1.64c-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.09 3.62.57.25 1.02.39 1.37.5.58.18 1.1.16 1.51.1.46-.07 1.41-.58 1.61-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z" />
  </svg>
);

export const WhatsAppFloatingButton: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(false);

  const whatsappUrl = `https://wa.me/923008264890?text=${encodeURIComponent(
    "Salam Vanity.pk team, I need help finding my correct bra size and have a few questions about your collections."
  )}`;

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end">
      {/* Tooltip Card */}
      {showTooltip && (
        <div className="mb-3 p-4 bg-white rounded-2xl shadow-xl border border-[#6B011B]/15 max-w-xs text-xs space-y-2 animate-in fade-in slide-in-from-bottom-2">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-[#6B011B] flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500" />
              Female Sizing Specialist Online
            </span>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
          <p className="text-[#7A6366]">
            Confused about your size or sister size? Chat discreetly with our female specialists on WhatsApp.
          </p>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-1.5 bg-[#25D366] text-white rounded-lg font-medium text-center hover:bg-[#20ba59] transition-colors"
          >
            Start WhatsApp Chat
          </a>
        </div>
      )}

      {/* Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setShowTooltip(true)}
        className="w-13 h-13 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white flex items-center justify-center shadow-lg hover:scale-105 transition-all duration-300 relative group"
        aria-label="Discreet WhatsApp consultation"
      >
        <WhatsAppIcon className="w-7 h-7" />
        <span className="absolute right-full mr-3 bg-[#201A1C] text-white text-[11px] font-medium py-1 px-3 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none hidden sm:block">
          Need Size Help? Female Support on WhatsApp
        </span>
      </a>
    </div>
  );
};
