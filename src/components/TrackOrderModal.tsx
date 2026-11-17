import React, { useState, useEffect } from 'react';
import {
  Search,
  X,
  Package,
  Truck,
  CheckCircle2,
  Clock,
  ShieldCheck,
  Copy,
  ExternalLink,
  MessageCircle,
  AlertCircle
} from 'lucide-react';
import { AdminDataManager, AdminOrder, OrderStatus } from '../lib/supabase';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

export const openTrackOrderModal = (query?: string) => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('open_track_order_modal', { detail: { query } }));
  }
};

export const TrackOrderModal: React.FC<Props> = ({ isOpen, onClose, initialQuery = '' }) => {
  const [query, setQuery] = useState(initialQuery);
  const [searchedOrder, setSearchedOrder] = useState<AdminOrder | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const [copiedTracking, setCopiedTracking] = useState(false);

  useEffect(() => {
    if (initialQuery) {
      setQuery(initialQuery);
      handleSearchWith(initialQuery);
    }
  }, [initialQuery]);

  // Keep searched order in sync with AdminDataManager real-time updates
  useEffect(() => {
    const handleUpdate = () => {
      if (searchedOrder) {
        const orders = AdminDataManager.getOrders();
        const found = orders.find((o) => o.id === searchedOrder.id || o.orderNumber === searchedOrder.orderNumber);
        if (found) setSearchedOrder(found);
      }
    };
    window.addEventListener('vanity_data_updated', handleUpdate);
    return () => window.removeEventListener('vanity_data_updated', handleUpdate);
  }, [searchedOrder]);

  if (!isOpen) return null;

  const handleSearchWith = (lookup: string) => {
    const clean = lookup.trim().toLowerCase();
    if (!clean) return;

    const orders = AdminDataManager.getOrders();
    const match = orders.find(
      (o) =>
        o.orderNumber.toLowerCase() === clean ||
        o.orderNumber.toLowerCase().replace(/[^a-z0-9]/g, '') === clean.replace(/[^a-z0-9]/g, '') ||
        o.customerPhone.replace(/[^0-9]/g, '').includes(clean.replace(/[^0-9]/g, '')) ||
        (clean.length >= 4 && o.id.toLowerCase().includes(clean))
    );

    setSearchedOrder(match || null);
    setHasSearched(true);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleSearchWith(query);
  };

  const handleCopyTracking = (code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedTracking(true);
    setTimeout(() => setCopiedTracking(false), 2000);
  };

  // Determine active step index: 0 = Confirmed, 1 = Processing, 2 = Shipped, 3 = Delivered
  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'Processing':
        return 1;
      case 'Confirmed':
        return 1;
      case 'Shipped':
        return 2;
      case 'Delivered':
        return 3;
      case 'Cancelled':
        return -1;
      default:
        return 1;
    }
  };

  const stepIndex = searchedOrder ? getStepIndex(searchedOrder.orderStatus) : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#FFF8F8] rounded-3xl shadow-2xl border border-[#6B011B]/15 overflow-hidden z-10 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="px-6 py-4 bg-white border-b border-[#6B011B]/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-[#6B011B]/10 text-[#6B011B] flex items-center justify-center">
              <Truck className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#201A1C]">
                Track Your Vanity Order
              </h3>
              <p className="text-[11px] text-[#7A6366]">
                Real-time status synced directly with courier hubs & admin dispatch
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full text-[#7A6366] hover:text-[#201A1C] hover:bg-[#FFF8F8]"
            aria-label="Close track order modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto flex-1 space-y-6">
          {/* Lookup Input Form */}
          <form onSubmit={handleSearchSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Enter Order ID (e.g. VAN-8841) or Mobile Phone #..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-[#6B011B]/20 text-xs sm:text-sm text-[#201A1C] focus:outline-none focus:border-[#6B011B] shadow-inner"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-[#6B011B] hover:bg-[#8B1E2F] text-white text-xs font-semibold tracking-wider uppercase transition-colors shrink-0"
            >
              Track
            </button>
          </form>

          {/* Quick sample chips */}
          {!hasSearched && (
            <div className="flex items-center gap-2 text-xs text-[#7A6366]">
              <span>Sample Orders:</span>
              <button
                type="button"
                onClick={() => {
                  setQuery('VAN-8841');
                  handleSearchWith('VAN-8841');
                }}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#6B011B]/15 text-[#6B011B] font-mono hover:bg-[#FFF8F8]"
              >
                VAN-8841 (Karachi)
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuery('VAN-8840');
                  handleSearchWith('VAN-8840');
                }}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#6B011B]/15 text-[#6B011B] font-mono hover:bg-[#FFF8F8]"
              >
                VAN-8840 (Shipped)
              </button>
            </div>
          )}

          {/* Results Display */}
          {hasSearched && searchedOrder && (
            <div className="space-y-6 animate-in fade-in duration-300">
              {/* Order Overview Header Card */}
              <div className="bg-white rounded-2xl p-5 border border-[#6B011B]/10 shadow-sm flex flex-col sm:flex-row justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-serif text-xl font-bold text-[#201A1C]">
                      Order #{searchedOrder.orderNumber}
                    </span>
                    <span
                      className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                        searchedOrder.orderStatus === 'Delivered'
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-300'
                          : searchedOrder.orderStatus === 'Shipped'
                          ? 'bg-purple-50 text-purple-700 border-purple-300'
                          : searchedOrder.orderStatus === 'Cancelled'
                          ? 'bg-red-50 text-red-700 border-red-300'
                          : 'bg-amber-50 text-amber-700 border-amber-300'
                      }`}
                    >
                      {searchedOrder.orderStatus}
                    </span>
                  </div>
                  <p className="text-xs text-[#7A6366] mt-1">
                    Placed on {new Date(searchedOrder.createdAt).toLocaleDateString('en-PK', {
                      month: 'short',
                      day: 'numeric',
                      year: 'numeric',
                    })}{' '}
                    for {searchedOrder.customerName}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-xs text-[#7A6366] block">Cash on Delivery Payable:</span>
                  <span className="font-serif text-xl font-bold text-[#6B011B] tabular-nums">
                    Rs. {searchedOrder.totalAmount.toLocaleString()}
                  </span>
                  <span className="text-[11px] text-cyan-700 block font-medium">
                    {searchedOrder.paymentStatus}
                  </span>
                </div>
              </div>

              {/* Step Progress Tracker */}
              {searchedOrder.orderStatus !== 'Cancelled' ? (
                <div className="bg-white p-5 rounded-2xl border border-[#6B011B]/10 shadow-sm">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-semibold text-[#201A1C] uppercase tracking-wider">
                      Fulfillment Progress
                    </span>
                    <span className="text-xs text-[#6B011B] font-medium flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" />
                      <span>Updated Live</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2 text-center text-xs relative">
                    {/* Step 1 */}
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shadow-sm">
                        <CheckCircle2 className="w-4 h-4" />
                      </div>
                      <span className="font-semibold text-[#201A1C] mt-2 text-[11px]">Placed</span>
                      <span className="text-[10px] text-zinc-500">Confirmed</span>
                    </div>

                    {/* Step 2 */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-sm ${
                          stepIndex >= 1
                            ? 'bg-emerald-600 text-white'
                            : 'bg-zinc-200 text-zinc-500'
                        }`}
                      >
                        {stepIndex >= 1 ? <CheckCircle2 className="w-4 h-4" /> : '2'}
                      </div>
                      <span className="font-semibold text-[#201A1C] mt-2 text-[11px]">Processing</span>
                      <span className="text-[10px] text-zinc-500">Plain Box Packing</span>
                    </div>

                    {/* Step 3 */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-sm ${
                          stepIndex >= 2
                            ? 'bg-purple-600 text-white'
                            : 'bg-zinc-200 text-zinc-500'
                        }`}
                      >
                        {stepIndex >= 2 ? <Truck className="w-4 h-4" /> : '3'}
                      </div>
                      <span className="font-semibold text-[#201A1C] mt-2 text-[11px]">Dispatched</span>
                      <span className="text-[10px] text-zinc-500">With {searchedOrder.courier}</span>
                    </div>

                    {/* Step 4 */}
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center font-bold shadow-sm ${
                          stepIndex >= 3
                            ? 'bg-emerald-600 text-white'
                            : 'bg-zinc-200 text-zinc-500'
                        }`}
                      >
                        {stepIndex >= 3 ? <CheckCircle2 className="w-4 h-4" /> : '4'}
                      </div>
                      <span className="font-semibold text-[#201A1C] mt-2 text-[11px]">Delivered</span>
                      <span className="text-[10px] text-zinc-500">At Doorstep</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <div>
                    <span className="font-semibold block">Order Cancelled</span>
                    <p>{searchedOrder.notes || 'This order was cancelled prior to dispatch.'}</p>
                  </div>
                </div>
              )}

              {/* Courier & Tracking Code Box */}
              {searchedOrder.trackingNumber && (
                <div className="bg-white p-4 rounded-2xl border border-[#6B011B]/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                  <div>
                    <span className="text-[#7A6366] block">Courier Partner & Air Waybill:</span>
                    <span className="font-semibold text-[#201A1C] text-sm">
                      {searchedOrder.courier} Express Courier
                    </span>
                    <p className="font-mono text-xs text-[#6B011B] mt-0.5">
                      {searchedOrder.trackingNumber}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleCopyTracking(searchedOrder.trackingNumber!)}
                      className="px-3 py-1.5 rounded-lg bg-[#FFF8F8] border border-[#6B011B]/20 text-[#6B011B] hover:bg-[#6B011B] hover:text-white transition-colors flex items-center gap-1.5 font-medium"
                    >
                      <Copy className="w-3.5 h-3.5" />
                      <span>{copiedTracking ? 'Copied!' : 'Copy Tracking'}</span>
                    </button>
                  </div>
                </div>
              )}

              {/* Discretion Guarantee Pill */}
              <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200 text-xs text-[#0E5C3B] flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 shrink-0 text-[#0E5C3B]" />
                <div>
                  <span className="font-semibold block">100% Discreet Packaging Verified</span>
                  <p className="text-[11px] text-emerald-800">
                    Parcel is encased in plain brown cardboard without external lingerie logos. Courier manifest reads: "Apparel".
                  </p>
                </div>
              </div>

              {/* Items in this Order */}
              <div className="bg-white p-5 rounded-2xl border border-[#6B011B]/10 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#201A1C] block">
                  Items In Parcel ({searchedOrder.items.length})
                </span>

                <div className="space-y-2.5 divide-y divide-gray-100">
                  {searchedOrder.items.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between pt-2.5 first:pt-0 gap-3 text-xs">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.productName}
                          className="w-12 h-12 object-contain rounded-lg bg-gray-50 border border-gray-100 p-1"
                        />
                        <div>
                          <span className="font-medium text-[#201A1C] block">{item.productName}</span>
                          <span className="text-zinc-500 text-[11px]">
                            Size: <strong className="text-[#6B011B]">{item.size}</strong> · Color: {item.color} · Qty: {item.quantity}
                          </span>
                        </div>
                      </div>
                      <span className="font-serif font-semibold text-[#201A1C] tabular-nums">
                        Rs. {(item.price * item.quantity).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Direct Support Footer */}
              <div className="text-center pt-2">
                <a
                  href={`https://wa.me/923008264890?text=${encodeURIComponent(
                    `Salam Vanity.pk team, I am checking status on my Order #${searchedOrder.orderNumber}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold uppercase tracking-wider transition-colors shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Need Delivery Help? Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          )}

          {/* Not Found Screen */}
          {hasSearched && !searchedOrder && (
            <div className="text-center py-8 space-y-4">
              <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
                <AlertCircle className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-serif text-lg font-semibold text-[#201A1C]">
                  Order Not Found
                </h4>
                <p className="text-xs text-[#7A6366] max-w-sm mx-auto mt-1">
                  We could not find an order matching "<strong>{query}</strong>". Please check the order number on your confirmation screen or WhatsApp message.
                </p>
              </div>

              <div className="pt-2">
                <a
                  href={`https://wa.me/923008264890?text=${encodeURIComponent(
                    `Salam Vanity.pk team, I cannot locate my order: ${query}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-xs font-semibold transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Ask Female Specialist on WhatsApp</span>
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
