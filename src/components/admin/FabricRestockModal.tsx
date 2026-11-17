import React, { useState } from 'react';
import {
  X,
  Package,
  Scissors,
  Truck,
  TrendingUp,
  RotateCcw,
  Check,
  AlertTriangle,
  FileText,
  Sliders,
  CheckCircle2,
  Plus,
  Minus
} from 'lucide-react';
import { AdminDataManager, OperationalKPIs } from '../../lib/supabase';

interface FabricRestockModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (title: string, message: string) => void;
}

export const FabricRestockModal: React.FC<FabricRestockModalProps> = ({
  isOpen,
  onClose,
  onNotify,
}) => {
  const currentKPIs = AdminDataManager.getOperationalKPIs();
  const [restockPct, setRestockPct] = useState<number>(currentKPIs.fabricRestockPct || 23);
  const [totalQuota] = useState<number>(currentKPIs.silkMetersQuota || 5000);
  const [activeBatch, setActiveBatch] = useState('PO-2026-SLK-088');
  const [poCreated, setPoCreated] = useState(false);

  if (!isOpen) return null;

  const currentMeters = Math.round((restockPct / 100) * totalQuota);

  const materials = [
    {
      name: 'Mulberry Raw Silk (Grade 6A)',
      supplier: 'Silk & Lace Mills Pakistan (Karachi)',
      currentMeters: Math.round(currentMeters * 0.32),
      quotaMeters: 1600,
      leadTime: '3 Days (TCS Express Air Freight)',
      status: restockPct < 30 ? 'Low Stock' : 'Adequate',
      color: 'bg-violet-500',
    },
    {
      name: 'Chantilly French Stretch Lace',
      supplier: 'European Textile Importers (Lahore)',
      currentMeters: Math.round(currentMeters * 0.28),
      quotaMeters: 1400,
      leadTime: '4 Days',
      status: restockPct < 25 ? 'Reorder Urgent' : 'Adequate',
      color: 'bg-purple-500',
    },
    {
      name: 'Microfiber Breathable Cup Liners',
      supplier: 'Faisalabad Knits & Comfort Tech',
      currentMeters: Math.round(currentMeters * 0.25),
      quotaMeters: 1250,
      leadTime: '2 Days',
      status: 'In Stock',
      color: 'bg-indigo-500',
    },
    {
      name: 'Satin Straps & Underwire Alloy Casing',
      supplier: 'Sialkot Precision Findings',
      currentMeters: Math.round(currentMeters * 0.15),
      quotaMeters: 750,
      leadTime: '2 Days',
      status: 'Optimal',
      color: 'bg-teal-500',
    },
  ];

  const handleUpdatePercentage = (newPct: number) => {
    const clamped = Math.max(5, Math.min(100, newPct));
    setRestockPct(clamped);
    AdminDataManager.updateOperationalKPIs({
      fabricRestockPct: clamped,
      silkMetersAvailable: Math.round((clamped / 100) * totalQuota),
    });
  };

  const handleOrderSilkBatch = () => {
    const nextPct = Math.min(100, restockPct + 12);
    handleUpdatePercentage(nextPct);
    setPoCreated(true);
    onNotify(
      'Silk Restock PO Dispatched',
      `PO #${activeBatch} issued to Silk & Lace Mills Pakistan for +${Math.round(0.12 * totalQuota)} meters. Restock level increased to ${nextPct}%.`
    );
    setTimeout(() => setPoCreated(false), 3500);
  };

  const handleReset = () => {
    handleUpdatePercentage(23);
    onNotify('Restock KPI Reset', 'Reset fabric restock back to baseline 23%.');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm transition-opacity" onClick={onClose} />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#111116] border border-zinc-800 text-zinc-100 rounded-3xl shadow-2xl overflow-hidden z-10 max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-5 bg-[#16161c] border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-violet-600 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-purple-900/30">
              <Scissors className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  Fabric & Silk Restock Management
                </h3>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-violet-950 text-violet-300 border border-violet-800 font-bold">
                  {restockPct}% Fulfilled
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Vanity luxury ateliers & silk procurement inventory workbench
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
          {/* Main Visual Progress Card */}
          <div className="p-5 rounded-2xl bg-[#171720] border border-zinc-800/90 shadow-inner">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-xs font-semibold text-zinc-300 block">Q1 Raw Fabric Quota Progress</span>
                <span className="text-[11px] text-zinc-400">
                  <strong className="text-white font-mono">{currentMeters.toLocaleString()}m</strong> of {totalQuota.toLocaleString()}m allocated for Vanity 2026 Production
                </span>
              </div>
              <div className="text-right">
                <span className="text-2xl font-bold font-mono text-violet-400">{restockPct}%</span>
                <span className="text-[10px] text-zinc-400 block">Quota Restocked</span>
              </div>
            </div>

            {/* Solid Rich Violet Pill Bar */}
            <div className="w-full h-7 bg-[#232330] rounded-xl overflow-hidden p-1 flex items-center border border-zinc-700/60">
              <div 
                style={{ width: `${restockPct}%` }}
                className="h-full bg-gradient-to-r from-violet-600 via-[#713bf4] to-purple-500 rounded-lg shadow-md shadow-violet-900/50 transition-all duration-500 flex items-center justify-end pr-2 text-[10px] font-bold text-white"
              >
                {restockPct >= 20 ? `${restockPct}%` : ''}
              </div>
            </div>

            {/* Quick Increment Controls */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-800">
              <span className="text-[11px] text-zinc-400">Adjust Restock Percentage:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleUpdatePercentage(restockPct - 5)}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-mono text-xs flex items-center gap-1"
                  title="Simulate 5% stock consumed in atelier"
                >
                  <Minus className="w-3 h-3" /> 5%
                </button>
                <button
                  onClick={() => handleUpdatePercentage(restockPct + 5)}
                  className="px-2.5 py-1 rounded-lg bg-violet-900/60 hover:bg-violet-800/80 text-violet-200 border border-violet-700/60 font-mono text-xs flex items-center gap-1"
                  title="Simulate 5% inbound restock"
                >
                  <Plus className="w-3 h-3" /> 5%
                </button>
                <button
                  onClick={handleReset}
                  className="px-2 py-1 rounded-lg text-zinc-400 hover:text-white text-[11px] flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> 23%
                </button>
              </div>
            </div>
          </div>

          {/* Detailed Materials Inventory Breakdown */}
          <div>
            <h4 className="text-xs font-semibold text-zinc-200 mb-2.5 flex items-center gap-2">
              <Package className="w-3.5 h-3.5 text-violet-400" />
              Fabric Inventory & Suppliers Breakdown
            </h4>
            <div className="space-y-2">
              {materials.map((mat, i) => (
                <div 
                  key={i}
                  className="p-3.5 rounded-2xl bg-[#16161d] border border-zinc-800/80 hover:border-zinc-700 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className={`w-2 h-2 rounded-full ${mat.color}`} />
                      <span className="font-semibold text-white">{mat.name}</span>
                      <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${
                        mat.status.includes('Urgent') || mat.status.includes('Low')
                          ? 'bg-amber-950 text-amber-300 border border-amber-800'
                          : 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                      }`}>
                        {mat.status}
                      </span>
                    </div>
                    <span className="text-[10px] text-zinc-400 block mt-1">
                      {mat.supplier} · Lead Time: {mat.leadTime}
                    </span>
                  </div>

                  <div className="text-right sm:text-right">
                    <span className="font-mono text-zinc-200 font-semibold block">
                      {mat.currentMeters}m / {mat.quotaMeters}m
                    </span>
                    <span className="text-[10px] text-zinc-500">
                      {Math.round((mat.currentMeters / mat.quotaMeters) * 100)}% Available
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Supplier Purchase Order Trigger Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-violet-950/40 via-purple-950/30 to-zinc-900 border border-violet-800/50 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-violet-300 font-semibold">
                <Truck className="w-4 h-4" />
                <span>Next Supply Inbound: TCS Air Freight</span>
              </div>
              <p className="text-[11px] text-zinc-400 mt-0.5">
                Batch PO #{activeBatch} · Silk & Lace Mills Pakistan (Settlement: Meezan Bank)
              </p>
            </div>

            <button
              onClick={handleOrderSilkBatch}
              className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white font-semibold text-xs shadow-md shadow-violet-900/50 active:scale-95 transition-all flex items-center justify-center gap-1.5 shrink-0"
            >
              {poCreated ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>PO Issued (+12%)</span>
                </>
              ) : (
                <>
                  <FileText className="w-3.5 h-3.5" />
                  <span>Receive Restock Batch (+12%)</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#16161c] border-t border-zinc-800 flex items-center justify-between">
          <span className="text-[11px] text-zinc-400">
            Current Active Metric: <strong className="text-white font-mono">{restockPct}% Fabric & Silk Restock</strong>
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
