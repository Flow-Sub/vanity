import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, Lock, Check } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { formatPrice, FREE_SHIPPING_THRESHOLD } from '../lib/fulfillment';

interface FooterProps {
  onOpenTrackOrder?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenTrackOrder }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-cream text-muted font-sans border-t border-gold/35 pt-16 pb-12 px-6">
      <div className="max-w-[1440px] mx-auto">
        {/* Pakistani Trust Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pb-12 border-b border-gold/30 text-center md:text-left">
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="w-10 h-10 rounded-full bg-blush flex items-center justify-center text-crimson">
              <Truck className="w-5 h-5" />
            </div>
            <h4 className="text-crimson text-xs uppercase tracking-widest font-semibold">
              Delivery &amp; Pickup
            </h4>
            <p className="text-xs text-muted">
              Free shipping from {formatPrice(FREE_SHIPPING_THRESHOLD)}. Free pickup in Karachi.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="w-10 h-10 rounded-full bg-blush flex items-center justify-center text-crimson">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h4 className="text-crimson text-xs uppercase tracking-widest font-semibold">
              100% Discreet Packaging
            </h4>
            <p className="text-xs text-muted">
              Plain brown cardboard boxes with zero brand names or lingerie mentions on outer labels.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="w-10 h-10 rounded-full bg-blush flex items-center justify-center text-crimson">
              <RotateCcw className="w-5 h-5" />
            </div>
            <h4 className="text-crimson text-xs uppercase tracking-widest font-semibold">
              14-Day Free Exchange
            </h4>
            <p className="text-xs text-muted">
              If the cup or band does not feel right, exchange easily with doorstep courier pickup.
            </p>
          </div>

          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="w-10 h-10 rounded-full bg-blush flex items-center justify-center text-crimson">
              <Lock className="w-5 h-5" />
            </div>
            <h4 className="text-crimson text-xs uppercase tracking-widest font-semibold">
              Female Fit Specialists
            </h4>
            <p className="text-xs text-muted">
              Personalized size consultations via confidential WhatsApp chat with female specialists.
            </p>
          </div>
        </div>

        {/* Main Footer Links */}
        <div className="py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo variant="dark" showTagline={true} />
            <p className="text-sm text-muted leading-relaxed max-w-sm">
              Vanity.pk is Pakistan’s dedicated online destination for comfortable, premium, and affordable lingerie. Built for modern women seeking perfect fit without compromise.
            </p>
            <div className="pt-2 text-xs text-muted">
              <span>Main Hubs: Karachi · Lahore · Islamabad</span>
            </div>
          </div>

          {/* Shop Links */}
          <div>
            <h5 className="text-crimson text-xs uppercase tracking-widest font-semibold mb-4">
              Shop Collections
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/shop" className="hover:text-crimson transition-colors">
                  All Bras & Lingerie
                </Link>
              </li>
              <li>
                <Link to="/shop?category=padded-tshirt" className="hover:text-crimson transition-colors">
                  Padded & T-Shirt Bras
                </Link>
              </li>
              <li>
                <Link to="/shop?category=daily-comfort" className="hover:text-crimson transition-colors">
                  Daily Cotton Wireless
                </Link>
              </li>
              <li>
                <Link to="/shop?category=fancy-lace" className="hover:text-crimson transition-colors">
                  Fancy & French Lace
                </Link>
              </li>
              <li>
                <Link to="/shop?category=full-support" className="hover:text-crimson transition-colors">
                  Full Coverage Support
                </Link>
              </li>
              <li>
                <Link to="/shop?category=under-1000" className="hover:text-crimson transition-colors">
                  Budget Bras Under Rs. 1,000
                </Link>
              </li>
            </ul>
          </div>

          {/* Help & Fit */}
          <div>
            <h5 className="text-crimson text-xs uppercase tracking-widest font-semibold mb-4">
              Help & Sizing
            </h5>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link to="/size-guide" className="hover:text-crimson transition-colors">
                  Bra Size Calculator
                </Link>
              </li>
              <li>
                <Link to="/size-guide#sister-sizes" className="hover:text-crimson transition-colors">
                  Sister Size Guide
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenTrackOrder}
                  className="hover:text-crimson transition-colors text-left flex items-center gap-1.5"
                >
                  <Truck className="w-3.5 h-3.5 text-crimson" />
                  <span>Track Your Order</span>
                </button>
              </li>
              <li>
                <Link to="/about" className="hover:text-crimson transition-colors">
                  Discreet Packaging Policy
                </Link>
              </li>
              <li>
                <Link to="/about#exchange" className="hover:text-crimson transition-colors">
                  14-Day Exchanges & Returns
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h5 className="text-crimson text-xs uppercase tracking-widest font-semibold mb-4">
              VIP Restock Updates
            </h5>
            <p className="text-xs text-muted mb-3 leading-relaxed">
              Be the first to know about restocks in limited cup sizes and seasonal sales.
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2">
              <input
                type="email"
                required
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-white border border-gold/50 text-xs text-crimson placeholder:text-muted focus:outline-none focus:border-gold"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-lg bg-crimson hover:bg-rose text-cream text-xs font-semibold uppercase tracking-wider transition-colors"
              >
                Join Private List
              </button>
            </form>
            {subscribed && (
              <div className="flex items-center gap-1.5 text-xs text-crimson mt-2">
                <Check className="w-3.5 h-3.5" />
                <span>Thank you. You are on the private list!</span>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-gold/30 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted">
          <div>
            © {new Date().getFullYear()} Vanity.pk. All rights reserved. Registered in Pakistan.
          </div>
          <div className="flex items-center gap-4">
            <span>Discreet Packaging</span>
            <span>·</span>
            <span>TCS & Leopard Courier</span>
            <span>·</span>
            <span>100% Discreet Delivery</span>
            <span>·</span>
            <Link to="/login" className="text-muted hover:text-crimson transition-colors underline">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
