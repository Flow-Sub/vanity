import React, { useState } from 'react';
import {
  X,
  Calendar,
  DollarSign,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  FileCheck,
  Clock,
  Building,
  RotateCcw
} from 'lucide-react';
import { AdminDataManager, OperationalKPIs } from '../../lib/supabase';

interface FiscalCycleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNotify: (title: string, message: string) => void;
}

export const FiscalCycleModal: React.FC<FiscalCycleModalProps> = ({
  isOpen,
  onClose,
  onNotify,
}) => {
  const currentKPIs = AdminDataManager.getOperationalKPIs();
  const [selectedQuarter, setSelectedQuarter] = useState<'Q1' | 'Q2' | 'Q3' | 'Q4' | 'Full Year'>(
    currentKPIs.fiscalQuarter || 'Q1'
  );
  const [fiscalYearLabel, setFiscalYearLabel] = useState(currentKPIs.fiscalCycleYear || 'Fiscal Cycle 2026');

  if (!isOpen) return null;

  const quarters = [
    {
      id: 'Q1' as const,
      name: 'Q1 2026 (Jan - Mar)',
      status: 'Active Quarter',
      budget: 'Rs. 5,800,000',
      revenue: 'Rs. 1,695,700 (MTD)',
      targetPct: 104,
      focus: 'Bridal Basics, Silk Straps & Spring Launch',
    },
    {
      id: 'Q2' as const,
      name: 'Q2 2026 (Apr - Jun)',
      status: 'Forecasted',
      budget: 'Rs. 6,200,000',
      revenue: 'Rs. 6,200,000 (Projected)',
      targetPct: 100,
      focus: 'Seamless Comfort Summer Linens & Bralettes',
    },
    {
      id: 'Q3' as const,
      name: 'Q3 2026 (Jul - Sep)',
      status: 'Peak Bridal',
      budget: 'Rs. 7,000,000',
      revenue: 'Rs. 7,400,000 (Projected)',
      targetPct: 106,
      focus: 'High-Luxe Velvet & Chantilly Bridal Sets',
    },
    {
      id: 'Q4' as const,
      name: 'Q4 2026 (Oct - Dec)',
      status: 'Winter Gala',
      budget: 'Rs. 5,500,000',
      revenue: 'Rs. 5,800,000 (Projected)',
      targetPct: 102,
      focus: 'Winter Velvet & Festive Gift Sets',
    },
  ];

  const handleSelectQuarter = (q: 'Q1' | 'Q2' | 'Q3' | 'Q4' | 'Full Year') => {
    setSelectedQuarter(q);
    const label = q === 'Full Year' ? 'Fiscal Cycle 2026 (Full Year)' : `Fiscal Cycle 2026 (${q})`;
    setFiscalYearLabel(label);
    AdminDataManager.updateOperationalKPIs({
      fiscalQuarter: q,
      fiscalCycleYear: label,
    });
    onNotify('Fiscal Cycle Updated', `Switched active period to ${label}. Revenue targets calibrated.`);
  };

  const handleReset = () => {
    handleSelectQuarter('Q1');
    AdminDataManager.updateOperationalKPIs({
      fiscalQuarter: 'Q1',
      fiscalCycleYear: 'Fiscal Cycle 2026',
    });
    setFiscalYearLabel('Fiscal Cycle 2026');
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
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 flex items-center justify-center text-white shadow-lg shadow-purple-900/30">
              <Calendar className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold tracking-tight text-white">
                  Fiscal Cycle 2026 Operations
                </h3>
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-purple-950 text-purple-300 border border-purple-800 font-semibold">
                  {selectedQuarter} Active
                </span>
              </div>
              <p className="text-xs text-zinc-400">
                Pakistan Corporate Year 2026 · FBR Sales Tax Compliance & Revenue Targets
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
          {/* Key Executive KPI Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-4 rounded-2xl bg-[#16161f] border border-zinc-800">
              <span className="text-[11px] text-zinc-400 block">Annual GMV Target</span>
              <span className="text-xl font-bold font-mono text-white block mt-1">Rs. 24.5M</span>
              <span className="text-[10px] text-emerald-400 font-medium">104% of monthly run-rate</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#16161f] border border-zinc-800">
              <span className="text-[11px] text-zinc-400 block">Tax Compliance</span>
              <span className="text-xl font-bold font-mono text-purple-400 block mt-1">18% GST</span>
              <span className="text-[10px] text-zinc-400">FBR Active · Electronic Invoicing</span>
            </div>

            <div className="p-4 rounded-2xl bg-[#16161f] border border-zinc-800">
              <span className="text-[11px] text-zinc-400 block">Settlement Pool</span>
              <span className="text-xl font-bold font-mono text-emerald-400 block mt-1">Rs. 1,695,700</span>
              <span className="text-[10px] text-zinc-400">Meezan & TCS Courier Pools</span>
            </div>
          </div>

          {/* Quarter Switcher */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-zinc-200">Select Fiscal Planning Quarter:</span>
              <button
                onClick={handleReset}
                className="text-[10px] text-zinc-400 hover:text-white flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" /> Reset to Cycle 2026
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {(['Q1', 'Q2', 'Q3', 'Q4'] as const).map((q) => (
                <button
                  key={q}
                  onClick={() => handleSelectQuarter(q)}
                  className={`p-3 rounded-2xl border text-center transition-all ${
                    selectedQuarter === q
                      ? 'bg-purple-950/70 border-purple-500 text-white shadow-md'
                      : 'bg-[#16161d] border-zinc-800 text-zinc-400 hover:text-white hover:bg-zinc-800'
                  }`}
                >
                  <span className="block font-bold text-sm font-mono">{q} 2026</span>
                  <span className="text-[10px] text-zinc-400 block mt-0.5">
                    {q === 'Q1' ? 'Current Active' : 'Planned Cycle'}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Quarter Breakdown Cards */}
          <div className="space-y-2.5">
            <span className="text-xs font-semibold text-zinc-300 block">Fiscal Timeline & Production Focus:</span>
            {quarters.map((quarter) => (
              <div
                key={quarter.id}
                onClick={() => handleSelectQuarter(quarter.id)}
                className={`p-3.5 rounded-2xl border cursor-pointer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                  selectedQuarter === quarter.id
                    ? 'bg-purple-950/30 border-purple-600/70'
                    : 'bg-[#15151b] border-zinc-800/80 hover:border-zinc-700'
                }`}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white text-xs">{quarter.name}</span>
                    <span className={`text-[9px] px-2 py-0.5 rounded-full font-medium ${
                      quarter.status === 'Active Quarter'
                        ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                        : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                    }`}>
                      {quarter.status}
                    </span>
                  </div>
                  <span className="text-[10px] text-zinc-400 block mt-1">
                    Focus: {quarter.focus}
                  </span>
                </div>

                <div className="text-left sm:text-right">
                  <span className="font-mono text-zinc-200 font-semibold block">{quarter.revenue}</span>
                  <span className="text-[10px] text-emerald-400 font-medium">
                    {quarter.targetPct}% Projected Pacing
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* FBR Compliance Badge */}
          <div className="p-3.5 rounded-2xl bg-zinc-900 border border-zinc-800 text-zinc-300 flex items-center gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
            <div className="text-[11px]">
              <span className="font-semibold text-white block">Audit & Regulatory Readiness</span>
              <span>
                All invoices comply with Government of Pakistan STRN/NTN requirements. COD disbursements are mapped to banking ledger.
              </span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-[#16161c] border-t border-zinc-800 flex items-center justify-between">
          <span className="text-[11px] text-zinc-400">
            Active Dashboard Tag: <strong className="text-white font-mono">{fiscalYearLabel}</strong>
          </span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold shadow-md transition-colors"
          >
            Apply & Close
          </button>
        </div>
      </div>
    </div>
  );
};
