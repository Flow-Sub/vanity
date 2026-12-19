import React, { useState } from 'react';
import { X, ShieldCheck, CheckCircle2, Truck, Package, Clock } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PAKISTAN_CITIES } from '../data/products';
import { AdminDataManager, AdminOrder } from '../lib/supabase';
import { openTrackOrderModal } from './TrackOrderModal';
import confetti from 'canvas-confetti';

export const CheckoutModal: React.FC = () => {
  const {
    isCheckoutOpen,
    closeCheckout,
    items,
    subtotal,
    shippingFee,
    clearCart,
  } = useCart();

  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: 'Karachi',
    address: '',
    specialInstructions: 'Standard plain brown packaging',
  });

  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [confirmedOrderId, setConfirmedOrderId] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isCheckoutOpen) return null;

  const selectedCityInfo = PAKISTAN_CITIES.find((c) => c.name === formData.city) || PAKISTAN_CITIES[0];
  const grandTotal = subtotal + shippingFee;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      const generatedNum = `VAN-${Math.floor(1000 + Math.random() * 9000)}`;
      setConfirmedOrderId(generatedNum);

      // Create full AdminOrder object and persist directly to AdminDataManager
      const newAdminOrder: AdminOrder = {
        id: `ord-${Date.now()}`,
        orderNumber: generatedNum,
        customerName: formData.fullName || 'Customer (Web Checkout)',
        customerPhone: formData.phone || '+92 300 1234567',
        customerEmail: formData.email || 'guest@vanity.pk',
        city: formData.city,
        address: formData.address || `${formData.city}, Pakistan`,
        discreetPackaging: true,
        paymentMethod: 'COD',
        paymentStatus: 'COD Pending',
        orderStatus: 'Processing',
        totalAmount: grandTotal,
        items: items.map((it) => ({
          productId: it.product.id,
          productName: it.product.name,
          size: it.size,
          color: it.color,
          quantity: it.quantity,
          price: it.product.price,
          image: it.product.whiteBgImage,
        })),
        notes: formData.specialInstructions || 'Discreet unbranded packaging requested.',
        courier: formData.city === 'Karachi' ? 'TCS' : formData.city === 'Lahore' ? 'Trax' : 'Leopard',
        trackingNumber: `TRX-${Math.floor(10000000 + Math.random() * 90000000)}`,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      AdminDataManager.addOrder(newAdminOrder);

      setOrderConfirmed(true);
      setIsSubmitting(false);
      clearCart();

      // Fire celebratory confetti in brand colors
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#6B011B', '#8B1E2F', '#D9A96B', '#F6E3E6'],
        });
      } catch {
        // fallback
      }
    }, 600);
  };

  const handleFinish = () => {
    setOrderConfirmed(false);
    closeCheckout();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={orderConfirmed ? handleFinish : closeCheckout}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-2xl bg-[#FFF8F8] rounded-3xl shadow-2xl border border-[#6B011B]/15 overflow-hidden z-10 max-h-[90dvh] flex flex-col">
        {/* Header */}
        <div className="shrink-0 px-4 sm:px-6 py-4 bg-white border-b border-[#6B011B]/10 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <Package className="w-5 h-5 text-[#6B011B]" />
            <div>
              <h3 className="font-serif text-lg font-semibold text-[#201A1C]">
                {orderConfirmed ? 'Order Confirmed!' : 'Discreet Cash on Delivery (Pakistan)'}
              </h3>
              <p className="text-[11px] text-[#7A6366]">
                {orderConfirmed ? 'Your parcel is being prepared' : '100% Unmarked packaging · Pay at doorstep'}
              </p>
            </div>
          </div>
          <button
            onClick={orderConfirmed ? handleFinish : closeCheckout}
            className="p-1 rounded-full text-[#7A6366] hover:text-[#201A1C] hover:bg-[#FFF8F8]"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="min-h-0 p-4 sm:p-6 overflow-y-auto overscroll-contain flex-1">
          {orderConfirmed ? (
            <div className="py-6 text-center space-y-6">
              <div className="w-16 h-16 bg-emerald-100 rounded-full flex items-center justify-center mx-auto text-[#0E5C3B] animate-bounce">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest font-semibold text-[#6B011B]">
                  Shukriya! Thank You
                </span>
                <h4 className="font-serif text-2xl font-bold text-[#201A1C] mt-1">
                  Order #{confirmedOrderId} Placed
                </h4>
                <p className="text-sm text-[#7A6366] max-w-md mx-auto mt-2">
                  We have dispatched your order to our discreet packaging hub. You will receive a WhatsApp verification message shortly.
                </p>
              </div>

              {/* Order Receipt Box */}
              <div className="bg-white p-5 rounded-2xl border border-[#6B011B]/10 text-left text-xs space-y-3 max-w-md mx-auto shadow-sm">
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-[#7A6366]">Delivery To:</span>
                  <span className="font-medium text-[#201A1C]">{formData.fullName} ({formData.phone})</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-[#7A6366]">City & Transit:</span>
                  <span className="font-medium text-[#201A1C]">{formData.city} ({selectedCityInfo.transitDays})</span>
                </div>
                <div className="flex justify-between border-b border-gray-100 pb-2">
                  <span className="text-[#7A6366]">Shipping Method:</span>
                  <span className="font-medium text-[#201A1C]">Discreet Plain Brown Box (COD)</span>
                </div>
                <div className="flex justify-between text-sm font-semibold text-[#6B011B] pt-1">
                  <span>Payable on Arrival:</span>
                  <span className="font-serif tabular-nums">Rs. {grandTotal.toLocaleString()}</span>
                </div>
              </div>

              <div className="flex items-center justify-center gap-2 text-xs text-[#0E5C3B] bg-emerald-50 py-2.5 px-4 rounded-xl max-w-md mx-auto">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Zero lingerie mention on shipment manifest. Label states: "Apparel".</span>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    const idToTrack = confirmedOrderId;
                    handleFinish();
                    setTimeout(() => openTrackOrderModal(idToTrack), 250);
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#D9A96B] hover:bg-[#E4BA7D] text-[#201A1C] text-xs font-bold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 shadow-sm"
                >
                  <Truck className="w-4 h-4" />
                  <span>Track This Order Live</span>
                </button>
                <button
                  onClick={handleFinish}
                  className="w-full sm:w-auto px-6 py-3.5 rounded-full bg-[#6B011B] hover:bg-[#8B1E2F] text-white text-xs font-semibold tracking-wider uppercase transition-colors"
                >
                  Back to Shopping
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Privacy Notice Banner */}
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-[#6B011B]/10 shadow-xs">
                <ShieldCheck className="w-5 h-5 text-[#6B011B] shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="font-semibold text-[#201A1C] block">Discretion Guarantee</span>
                  <p className="text-[#7A6366]">
                    Your parcel will arrive in a completely plain brown cardboard box. Couriers (TCS / Leopard / Call Courier) have no visibility into the contents.
                  </p>
                </div>
              </div>

              {/* Form Fields */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#201A1C] mb-1">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ayesha Khan"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#6B011B]/15 text-sm text-[#201A1C] focus:outline-none focus:border-[#6B011B]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#201A1C] mb-1">
                    WhatsApp / Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="0300-1234567"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#6B011B]/15 text-sm text-[#201A1C] focus:outline-none focus:border-[#6B011B]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#201A1C] mb-1">
                    City (Pakistan) *
                  </label>
                  <select
                    value={formData.city}
                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#6B011B]/15 text-sm text-[#201A1C] focus:outline-none focus:border-[#6B011B]"
                  >
                    {PAKISTAN_CITIES.map((city) => (
                      <option key={city.name} value={city.name}>
                        {city.name} ({city.transitDays} delivery)
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#201A1C] mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    type="email"
                    placeholder="ayesha@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#6B011B]/15 text-sm text-[#201A1C] focus:outline-none focus:border-[#6B011B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#201A1C] mb-1">
                  Complete Delivery Address *
                </label>
                <textarea
                  required
                  rows={2}
                  placeholder="House/Apartment #, Street, Block, Area, Landmark"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  className="w-full px-4 py-2.5 rounded-xl bg-white border border-[#6B011B]/15 text-sm text-[#201A1C] focus:outline-none focus:border-[#6B011B]"
                />
              </div>

              {/* Delivery Speed Callout */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-white border border-[#6B011B]/10 text-xs">
                <div className="flex items-center gap-2 text-[#7A6366]">
                  <Clock className="w-4 h-4 text-[#C89B58]" />
                  <span>Estimated delivery to <strong>{formData.city}</strong>:</span>
                </div>
                <span className="font-semibold text-[#6B011B]">{selectedCityInfo.transitDays}</span>
              </div>

              {/* Order Summary & Submit Button */}
              <div className="border-t border-[#6B011B]/10 pt-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-[#7A6366] block">Total Amount Due at Doorstep:</span>
                  <span className="font-serif text-2xl font-bold text-[#6B011B] tabular-nums">
                    Rs. {grandTotal.toLocaleString()}
                  </span>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting || items.length === 0}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#6B011B] hover:bg-[#8B1E2F] text-white text-xs font-semibold tracking-wider uppercase transition-colors shadow-lg shadow-[#6B011B]/20 disabled:opacity-50"
                >
                  {isSubmitting ? 'Confirming Order...' : 'Confirm Cash on Delivery Order'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
