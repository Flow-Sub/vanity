import React, { useState } from 'react';
import {
  X,
  Truck,
  RotateCcw,
  CheckCircle2,
  TrendingUp,
  MapPin,
  Clock,
  Calculator,
  ShieldCheck,
  Plus,
  Minus,
  FileCheck
} from 'lucide-react';
import { AdminDataManager, OperationalKPIs } from '../../lib/supabase';

interface CourierRatioModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (title: string, message: string) => void;
}

export const CourierRatioModal: React.FC<CourierRatioModalProps> = ({
  isOpen,
  onClose,
  onNotify,
}) => {
  const currentKPIs = AdminDataManager.getOperationalKPIs();
  const [courierRatio, setCourierRatio] = useState<number>(currentKPIs.courierRatio || 1.24);

  // Logistics Rate Calculator State
  const [calcCity, setCalcCity] = useState('Karachi');
  const [calcWeight, setCalcWeight] = useState(0.5);
  const [selectedPartner, setSelectedPartner] = useState<'TCS' | 'Trax' | 'CallCourier'>('TCS');
  const [generatedWaybill, setGeneratedWaybill] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleUpdateRatio = (newRatio: number) => {
    const clamped = parseFloat(Math.max(0.8, Math.min(2.0, newRatio)).toFixed(2));
    setCourierRatio(clamped);
    AdminDataManager.updateOperationalKPIs({
      courierRatio: clamped,
    });
  };

  const handleSimulateDispatch = () => {
    const nextRatio = parseFloat((courierRatio + 0.06).toFixed(2));
    handleUpdateRatio(nextRatio);
    onNotify(
      'Evening Courier Manifest Dispatched',
      `TCS and Trax couriers collected 48 discreet plain packages. Active Courier Ratio elevated to ${nextRatio}.`
    );
  };

  const handleReset = () => {
    handleUpdateRatio(1.24);
    onNotify('Courier Ratio Reset', 'Reset delivery velocity ratio to standard 1.24 benchmark.');
  };

  const calculateShippingRate = () => {
    if (calcCity === 'Karachi') return 220;
    if (['Lahore', 'Islamabad', 'Rawalpindi'].includes(calcCity)) return 280;
    return 350;
  };

  const handleGenerateWaybill = () => {
    const randomCode = `VAN-${selectedPartner}-${Math.floor(100000 + Math.random() * 900000)}`;
    setGeneratedWaybill(randomCode);
    onNotify('Air Waybill Created', `Sample ${selectedPartner} Discreet COD Waybill #${randomCode} generated.`);
  };

  const partners = [
    {
      name: 'TCS Express Pakistan',
      volumeShare: '64%',
      ratio: (courierRatio * 1.03).toFixed(2),
      avgTat: '2.1 Days',
      coverage: 'Major Metros (Karachi, Lahore, Islamabad)',
      successRate: '94.2%',
      color: 'text-red-400',
    },
    {
      name: 'Trax Logistics COD',
      volumeShare: '22%',
      ratio: (courierRatio * 0.95).toFixed(2),
      avgTat: '2.8 Days',
      coverage: 'Punjab & Interior Sindh Hubs',
      successRate: '89.5%',
      color: 'text-amber-400',
    },
    {
      name: 'Call Courier / BlueEx',
      volumeShare: '14%',
      ratio: (courierRatio * 0.98).toFixed(2),
      avgTat: '3.2 Days',
      coverage: 'KPK, Balochistan & Northern Areas',
      successRate: '91.0%',
      color: 'text-blue-400',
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
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  Courier Ratio & Logistics Performance
                </h3>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800 font-bold">
                  {courierRatio} Velocity Index
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Discreet Cash on Delivery fulfillment tracking across TCS, Trax & Leopards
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
          {/* Main Index Card */}
          <div className="p-5 rounded-2xl bg-[#171720] border border-zinc-800/90 shadow-inner">
            <div className="flex items-center justify-between mb-3">
              <div>
                <span className="text-xs font-semibold text-zinc-300 block">Dispatch-to-Pipeline Ratio</span>
                <span className="text-[11px] text-zinc-400">
                  Measures dispatch velocity: <strong className="text-emerald-400 font-mono">{courierRatio}x</strong> parcels dispatched per delivered batch
                </span>
              </div>
              <div className="text-right">
                <span className="text-3xl font-bold font-mono text-white">{courierRatio}</span>
                <span className="text-[10px] text-emerald-400 block font-medium">Healthy Turnaround</span>
              </div>
            </div>

            {/* Ratio Scale Visualizer */}
            <div className="w-full h-3 bg-[#232330] rounded-full overflow-hidden relative border border-zinc-700/60 mt-3">
              <div
                style={{ width: `${Math.min(100, (courierRatio / 1.8) * 100)}%` }}
                className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-emerald-400 rounded-full transition-all duration-300"
              />
            </div>

            {/* Quick Adjustment Buttons */}
            <div className="flex items-center justify-between mt-4 pt-3 border-t border-zinc-800">
              <span className="text-[11px] text-zinc-400">Calibrate Logistics Metric:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleUpdateRatio(courierRatio - 0.05)}
                  className="px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-mono text-xs flex items-center gap-1"
                >
                  <Minus className="w-3 h-3" /> 0.05
                </button>
                <button
                  onClick={() => handleUpdateRatio(courierRatio + 0.05)}
                  className="px-2.5 py-1 rounded-lg bg-purple-900/60 hover:bg-purple-800/80 text-purple-200 border border-purple-700/60 font-mono text-xs flex items-center gap-1"
                >
                  <Plus className="w-3 h-3" /> 0.05
                </button>
                <button
                  onClick={handleReset}
                  className="px-2 py-1 rounded-lg text-zinc-400 hover:text-white text-[11px] flex items-center gap-1"
                >
                  <RotateCcw className="w-3 h-3" /> 1.24 Baseline
                </button>
              </div>
            </div>
          </div>

          {/* Courier Performance Breakdown */}
          <div>
            <h4 className="text-xs font-semibold text-zinc-200 mb-2.5 flex items-center gap-2">
              <Truck className="w-3.5 h-3.5 text-purple-400" />
              Pakistani Courier Partner Performance
            </h4>
            <div className="space-y-2">
              {partners.map((partner, i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-2xl bg-[#16161d] border border-zinc-800/80 hover:border-zinc-700 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{partner.name}</span>
                      <span className="text-[9px] px-2 py-0.5 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700">
                        {partner.volumeShare} Share
                      </span>
                    </div>
                    <span className="text-[10px] text-zinc-400 block mt-1">
                      {partner.coverage} · Avg Delivery: {partner.avgTat}
                    </span>
                  </div>

                  <div className="text-left sm:text-right">
                    <span className="font-mono text-white font-bold block">
                      {partner.ratio} Ratio
                    </span>
                    <span className="text-[10px] text-emerald-400 font-medium">
                      {partner.successRate} Delivered
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive Discreet Courier Rate & Air Waybill Calculator */}
          <div className="p-4 rounded-2xl bg-[#16161e] border border-zinc-800">
            <span className="text-xs font-semibold text-zinc-200 flex items-center gap-2 mb-3">
              <Calculator className="w-3.5 h-3.5 text-purple-400" />
              Live Discreet Shipping Cost & Waybill Generator
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">Destination City:</label>
                <select
                  value={calcCity}
                  onChange={(e) => setCalcCity(e.target.value)}
                  className="w-full bg-[#1b1b24] border border-zinc-700 text-white rounded-xl px-2.5 py-1.5 text-xs focus:outline-none"
                >
                  <option value="Karachi">Karachi (Same Day)</option>
                  <option value="Lahore">Lahore (Next Day)</option>
                  <option value="Islamabad">Islamabad</option>
                  <option value="Rawalpindi">Rawalpindi</option>
                  <option value="Faisalabad">Faisalabad</option>
                  <option value="Multan">Multan</option>
                  <option value="Peshawar">Peshawar</option>
                  <option value="Quetta">Quetta</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">Courier Partner:</label>
                <select
                  value={selectedPartner}
                  onChange={(e) => setSelectedPartner(e.target.value as any)}
                  className="w-full bg-[#1b1b24] border border-zinc-700 text-white rounded-xl px-2.5 py-1.5 text-xs focus:outline-none"
                >
                  <option value="TCS">TCS Express (Air)</option>
                  <option value="Trax">Trax Logistics</option>
                  <option value="CallCourier">Call Courier</option>
                </select>
              </div>

              <div>
                <label className="text-[11px] text-zinc-400 block mb-1">Calculated COD Fee:</label>
                <div className="px-3 py-1.5 rounded-xl bg-purple-950/50 border border-purple-800 text-purple-300 font-mono font-bold text-xs flex items-center justify-between">
                  <span>Rs. {calculateShippingRate()}</span>
                  <span className="text-[9px] text-zinc-400 font-normal">Plain Box Inc.</span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-2 border-t border-zinc-800">
              <button
                onClick={handleGenerateWaybill}
                className="w-full sm:w-auto px-4 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold flex items-center justify-center gap-1.5"
              >
                <FileCheck className="w-3.5 h-3.5" />
                <span>Generate Test Air Waybill</span>
              </button>

              {generatedWaybill && (
                <span className="font-mono text-[11px] text-emerald-400 bg-emerald-950/40 px-3 py-1 rounded-lg border border-emerald-800">
                  Waybill: <strong>{generatedWaybill}</strong> (Manifest: Apparel)
                </span>
              )}
            </div>
          </div>

          {/* Discreet Manifest Security Note */}
          <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-300 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <div className="text-[11px]">
              <span className="font-semibold text-white block">100% Privacy Guarantee on Waybills</span>
              <span>
                Courier labels are printed strictly with the commodity label "Apparel & Textiles". Courier delivery drivers have zero knowledge of lingerie contents.
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#16161c] border-t border-zinc-800 flex items-center justify-between">
          <span className="text-[11px] text-zinc-400">
            Active Dashboard Metric: <strong className="text-white font-mono">{courierRatio} Courier Ratio</strong>
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={handleSimulateDispatch}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold"
            >
              Simulate Dispatch (+0.06)
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-semibold"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
