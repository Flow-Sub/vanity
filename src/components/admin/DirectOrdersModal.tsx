import React, { useState } from 'react';
import {
  X,
  Compass,
  TrendingUp,
  MessageCircle,
  Instagram,
  Globe,
  Users,
  RotateCcw,
  Plus,
  Minus,
  Sparkles,
  ShoppingBag
} from 'lucide-react';
import { AdminDataManager, OperationalKPIs } from '../../lib/supabase';

interface DirectOrdersModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (title: string, message: string) => void;
}

export const DirectOrdersModal: React.FC<DirectOrdersModalProps> = ({
  isOpen,
  onClose,
  onNotify,
}) => {
  const currentKPIs = AdminDataManager.getOperationalKPIs();
  const [directPct, setDirectPct] = useState<number>(currentKPIs.directOrdersPct || 12);

  if (!isOpen) return null;

  const handleUpdatePercentage = (newPct: number) => {
    const clamped = Math.max(5, Math.min(60, newPct));
    setDirectPct(clamped);
    AdminDataManager.updateOperationalKPIs({
      directOrdersPct: clamped,
      directOrdersVolume: Math.round(clamped * 11.8),
    });
  };

  const handleSimulateCampaign = () => {
    const nextPct = Math.min(60, directPct + 4);
    handleUpdatePercentage(nextPct);
    onNotify(
      'Direct Orders Campaign Simulated',
      `VIP SMS & Newsletter sent to 1,200 Pakistani subscribers. Direct orders boosted to ${nextPct}%.`
    );
  };

  const handleReset = () => {
    handleUpdatePercentage(12);
    onNotify('Direct Orders Reset', 'Reset direct orders percentage back to official 12% baseline.');
  };

  const channels = [
    {
      name: 'Direct Website Visitors (vanity.pk)',
      share: `${directPct}%`,
      aov: 'Rs. 4,250',
      volume: `${Math.round(directPct * 11.8)} Orders`,
      icon: <Globe className="w-4 h-4 text-purple-400" />,
      desc: 'Organic bookmark traffic, direct typed URLs & search results',
      highlight: true,
      color: 'bg-purple-500',
    },
    {
      name: 'Instagram & TikTok Boutique Catalog',
      share: `${Math.max(10, 60 - directPct)}%`,
      aov: 'Rs. 3,100',
      volume: '380 Orders',
      icon: <Instagram className="w-4 h-4 text-pink-400" />,
      desc: 'Haute visual lookbooks, discreet bridal previews & reels',
      highlight: false,
      color: 'bg-pink-500',
    },
    {
      name: 'WhatsApp Fitting Concierge',
      share: '26%',
      aov: 'Rs. 4,800',
      volume: '215 Orders',
      icon: <MessageCircle className="w-4 h-4 text-emerald-400" />,
      desc: 'Private fit consultations and direct telephone COD booking',
      highlight: false,
      color: 'bg-emerald-500',
    },
    {
      name: 'Returning VIP Clientele',
      share: '14%',
      aov: 'Rs. 5,200',
      volume: '118 Orders',
      icon: <Users className="w-4 h-4 text-amber-400" />,
      desc: 'Repeat lingerie buyers ordering quarterly seasonal rotations',
      highlight: false,
      color: 'bg-amber-500',
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity" onClick={onClose} />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#111116] border border-zinc-800 text-zinc-100 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 bg-[#16161c] border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-900/30">
              <Compass className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  Direct Orders & Channel Attribution
                </h3>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800 font-bold">
                  {directPct}% Direct
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Customer acquisition sources across Pakistan & direct vanity.pk storefront
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          {/* Main Equalizer & Direct Orders Control Card */}
          <div className="p-5 rounded-2xl bg-[#171720] border border-zinc-800/90 shadow-inner">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-xs font-semibold text-zinc-300 block">Direct Website Order Share</span>
                <span className="text-[11px] text-zinc-400">
                  Customers who arrive directly at <strong className="text-white">vanity.pk</strong> without third-party ad spend
                </span>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold font-mono text-purple-400">{directPct}%</span>
                <span className="text-[10px] text-zinc-400 block">Attribution Share</span>
              </div>
            </div>

            {/* Simulated Live Equalizer Bar */}
            <div className="flex items-end gap-1.5 h-10 p-2 bg-[#22222e] rounded-xl border border-zinc-800">
              {Array.from({ length: 24 }).map((_, idx) => {
                const isActive = idx < Math.round((directPct / 100) * 24);
                const height = 20 + Math.sin(idx * 0.8) * 15;
                return (
                  <div
                    key={idx}
                    style={{ height: `${height}px` }}
                    className={`flex-1 rounded-sm transition-all duration-300 ${
                      isActive 
                        ? 'bg-purple-500 shadow-sm shadow-purple-500/50' 
                        : 'bg-zinc-700/40'
                    }`}
                  />
                );
              })}
            </div>

            {/* Quick Adjustment Buttons */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-800">
              <span className="text-[11px] text-zinc-400">Fine-tune Direct Share:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleUpdatePercentage(directPct - 2)}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-mono text-xs flex items-center gap-1"
                >
                  <Minus className="w-3 h-3" /> 2%
                </button>
                <button
                  onClick={() => handleUpdatePercentage(directPct + 2)}
                  className="px-2.5 py-1 rounded-lg bg-purple-900/60 hover:bg-purple-800/80 text-purple-200 border border-purple-700/60 font-mono text-xs flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> 2%
                </button>
                <button
                  onClick={handleReset}
                  className="px-2 py-1 rounded-lg text-zinc-400 hover:text-white text-[11px] flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> 12% Baseline
                </button>
              </div>
            </div>
          </div>

          {/* Attribution Channels List */}
          <div>
            <h4 className="text-xs font-semibold text-zinc-200 mb-2.5 flex items-center gap-2">
              <ShoppingBag className="w-3.5 h-3.5 text-purple-400" />
              Pakistani Customer Acquisition Channels
            </h4>
            <div className="space-y-2">
              {channels.map((ch, i) => (
                <div
                  key={i}
                  className={`p-3.5 rounded-2xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                    ch.highlight
                      ? 'bg-purple-950/25 border-purple-600/60 shadow-xs'
                      : 'bg-[#16161d] border-zinc-800/80 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 shrink-0">
                      {ch.icon}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-white">{ch.name}</span>
                        {ch.highlight && (
                          <span className="text-[9px] px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800 font-bold">
                            Current Focus
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-zinc-400 block mt-0.5">
                        {ch.desc}
                      </span>
                    </div>
                  </div>

                  <div className="text-left sm:text-right pl-11 sm:pl-0">
                    <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
                      <span className="font-mono text-base font-bold text-white">
                        {ch.share}
                      </span>
                      <span className="text-[10px] text-emerald-400 font-medium">
                        AOV {ch.aov}
                      </span>
                    </div>
                    <span className="text-[10px] text-zinc-500 hidden sm:block">
                      {ch.volume}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Growth Simulator Action */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-950/40 via-indigo-950/30 to-zinc-900 border border-purple-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-purple-300 font-semibold">
                <Sparkles className="w-4 h-4" />
                <span>Direct Organic Acquisition Campaign</span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Simulate targeted VIP SMS re-engagement to elevate direct organic orders on vanity.pk
              </p>
            </div>

            <button
              onClick={handleSimulateCampaign}
              className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-semibold text-xs shadow-md shadow-purple-900/50 active:scale-95 transition-all shrink-0"
            >
              Simulate Campaign (+4%)
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#16161c] border-t border-zinc-800 flex items-center justify-between">
          <span className="text-[11px] text-zinc-400">
            Current Active Metric: <strong className="text-white font-mono">{directPct}% Direct Orders</strong>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
