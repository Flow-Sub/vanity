import React, { useState, useRef, useCallback } from 'react';
import { Sparkles, MoveHorizontal } from 'lucide-react';

interface InteractiveComparisonSliderProps {
  whiteBgImage: string;
  detailImage: string;
  productName: string;
}

export const InteractiveComparisonSlider: React.FC<InteractiveComparisonSliderProps> = ({
  whiteBgImage,
  detailImage,
  productName,
}) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(5, Math.min(95, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging && e.buttons !== 1) return;
    handleMove(e.clientX);
  };

  return (
    <div className="space-y-3 select-none">
      <div className="flex items-center justify-between text-xs text-[#7A6366]">
        <span className="font-semibold text-[#6B011B] flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-[#C89B58]" />
          <span>Interactive Studio vs. Detail Slider</span>
        </span>
        <span className="hidden sm:inline">Drag the divider to compare</span>
      </div>

      <div
        ref={containerRef}
        onMouseDown={() => setIsDragging(true)}
        onMouseUp={() => setIsDragging(false)}
        onMouseLeave={() => setIsDragging(false)}
        onMouseMove={handleMouseMove}
        onTouchMove={handleTouchMove}
        className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden cursor-ew-resize bg-white border border-[#6B011B]/15 shadow-md"
      >
        {/* Underneath layer: Macro Detail image */}
        <img
          src={detailImage}
          alt={`${productName} Macro Detail`}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        />
        <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-xs text-white text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-sm pointer-events-none">
          Macro Texture
        </div>

        {/* Top layer: Studio White BG image (clipped by slider position) */}
        <div
          className="absolute inset-0 overflow-hidden pointer-events-none"
          style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
        >
          <div className="w-full h-full bg-white flex items-center justify-center p-4">
            <img
              src={whiteBgImage}
              alt={`${productName} Studio White BG`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="absolute top-3 left-3 bg-[#6B011B] text-white text-[10px] tracking-wider uppercase px-2.5 py-1 rounded-sm pointer-events-none">
            Studio White Cut
          </div>
        </div>

        {/* Divider Handle */}
        <div
          className="absolute top-0 bottom-0 w-[2px] bg-white shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20 pointer-events-none"
          style={{ left: `${sliderPosition}%` }}
        >
          <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-[#6B011B] border-2 border-white text-white flex items-center justify-center shadow-lg">
            <MoveHorizontal className="w-4 h-4" />
          </div>
        </div>
      </div>
    </div>
  );
};
