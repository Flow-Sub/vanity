import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Search, Menu, X, ShieldCheck, LayoutDashboard, Truck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useCart } from '../context/CartContext';

interface NavbarProps {
  onOpenTrackOrder?: () => void;
  overlay?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenTrackOrder, overlay = false }) => {
  const { itemCount, openCart } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop Bras', path: '/shop' },
    { name: 'Size Guide', path: '/size-guide' },
    { name: 'Our Story', path: '/about' },
  ];

  return (
    <>
      {/* Top Pakistani Trust Marquee */}
      <div className="bg-[#6B011B] text-[#FFF8F8] text-[11px] tracking-[0.2em] uppercase py-2 overflow-hidden select-none border-b border-[#8B1E2F] flex">
        <div className="animate-marquee flex items-center gap-8 text-white/90">
          <span className="flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D9A96B]" />
            <span>100% Discreet Packaging in Plain Unmarked Boxes</span>
          </span>
          <span className="text-[#D9A96B]">✦</span>
          <span>Cash on Delivery Across Pakistan</span>
          <span className="text-[#D9A96B]">✦</span>
          <span>Free Delivery Over Rs. 3,500</span>
          <span className="text-[#D9A96B]">✦</span>
          <span>14-Day Hassle-Free Exchange</span>
          <span className="text-[#D9A96B]">✦</span>
          <span className="flex items-center gap-1.5 font-medium">
            <ShieldCheck className="w-3.5 h-3.5 text-[#D9A96B]" />
            <span>100% Discreet Packaging in Plain Unmarked Boxes</span>
          </span>
          <span className="text-[#D9A96B]">✦</span>
          <span>Cash on Delivery Across Pakistan</span>
          <span className="text-[#D9A96B]">✦</span>
          <span>Free Delivery Over Rs. 3,500</span>
          <span className="text-[#D9A96B]">✦</span>
          <span>14-Day Hassle-Free Exchange</span>
          <span className="text-[#D9A96B]">✦</span>
        </div>
      </div>

      {/* Main Navigation Header */}
      <header
        className={
          overlay
            ? 'absolute top-[33px] inset-x-0 z-40 bg-gradient-to-b from-black/30 via-black/10 to-transparent border-b border-white/10 transition-colors duration-300'
            : 'sticky top-0 z-40 bg-[#FFF8F8]/95 backdrop-blur-md border-b border-[#6B011B]/10 transition-colors duration-300'
        }
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-6 h-16 sm:h-20 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 lg:gap-6">
          {/* Centered brand wordmark */}
          <div className="col-start-2 row-start-1 flex items-center justify-center">
            <BrandLogo variant={overlay ? 'light' : 'dark'} />
          </div>

          <div className="col-start-1 row-start-1 flex items-center justify-self-start lg:hidden">
            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2 focus:outline-none transition-colors ${
                overlay ? 'text-white hover:text-white/75' : 'text-[#201A1C] hover:text-[#6B011B]'
              }`}
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className={`p-2 transition-colors focus:outline-none ${
                overlay ? 'text-white/85 hover:text-white' : 'text-[#201A1C]/80 hover:text-[#6B011B]'
              }`}
              aria-label="Search bras"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation links */}
          <nav className="col-start-1 row-start-1 hidden lg:flex items-center gap-4 xl:gap-6 text-xs xl:text-sm font-medium tracking-wide">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `relative py-1 whitespace-nowrap transition-colors duration-200 ${
                    overlay
                      ? isActive
                        ? 'text-white font-semibold after:w-full'
                        : 'text-white/80 hover:text-white'
                      : isActive
                        ? 'text-[#6B011B] font-semibold after:w-full'
                        : 'text-[#201A1C]/80 hover:text-[#6B011B]'
                  } after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] ${
                    overlay ? 'after:bg-white' : 'after:bg-[#6B011B]'
                  } after:transition-all after:duration-300 ${
                    isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: Actions */}
          <div className="col-start-3 row-start-1 flex items-center justify-end gap-1 sm:gap-3 justify-self-end">
            {/* Search Trigger */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className={`hidden lg:block p-2 transition-colors focus:outline-none ${
                overlay ? 'text-white/85 hover:text-white' : 'text-[#201A1C]/80 hover:text-[#6B011B]'
              }`}
              aria-label="Search bras"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Track Order Quick Action */}
            <button
              onClick={onOpenTrackOrder}
              className={`hidden min-[1200px]:flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors ${
                overlay
                  ? 'border-white/35 text-white hover:bg-white/15'
                  : 'border-[#6B011B]/20 text-[#6B011B] hover:bg-[#6B011B]/10'
              }`}
              title="Track Your Order"
            >
              <Truck className="w-3.5 h-3.5" />
              <span>Track Order</span>
            </button>

            {/* Admin Portal Quick Link */}
            <Link
              to="/admin"
              className={`hidden 2xl:flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-xs font-medium transition-colors ${
                overlay
                  ? 'border-white/35 text-white hover:bg-white/15'
                  : 'border-[#6B011B]/20 text-[#6B011B] hover:bg-[#6B011B]/10'
              }`}
              title="Admin Dashboard (/admin)"
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Admin</span>
            </Link>

            {/* Cart Button */}
            <button
              onClick={openCart}
              className={`relative flex min-h-11 items-center gap-1.5 sm:gap-2.5 px-3 sm:px-4 py-2 rounded-full text-xs tracking-wider uppercase font-medium transition-all duration-200 shadow-sm ${
                overlay
                  ? 'bg-white text-[#6B011B] hover:bg-[#FFF2F3] shadow-black/15'
                  : 'bg-[#6B011B] text-white hover:bg-[#8B1E2F] shadow-[#6B011B]/20'
              }`}
              aria-label={`Shopping Cart with ${itemCount} items`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline">Bag</span>
              <span className="flex items-center justify-center w-5 h-5 text-[11px] font-bold rounded-full bg-white text-[#6B011B]">
                {itemCount}
              </span>
            </button>
          </div>
        </div>

        {/* Collapsible Search Bar */}
        {searchOpen && (
          <div className="border-t border-[#6B011B]/10 bg-white/95 px-6 py-4 shadow-inner">
            <form onSubmit={handleSearchSubmit} className="max-w-xl mx-auto flex items-center gap-3">
              <Search className="w-5 h-5 text-[#7A6366]" />
              <input
                type="text"
                placeholder="Search by style (e.g., T-shirt bra, cotton wireless, lace bralette)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
                className="w-full bg-transparent border-none text-sm focus:outline-none text-[#201A1C] placeholder:text-[#7A6366]"
              />
              <button
                type="submit"
                className="px-4 py-1.5 text-xs font-medium uppercase tracking-wider text-white bg-[#6B011B] rounded-full hover:bg-[#8B1E2F]"
              >
                Search
              </button>
            </form>
          </div>
        )}

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden max-h-[calc(100dvh-100px)] overflow-y-auto border-t border-[#6B011B]/10 bg-[#FFF8F8] px-6 py-6 space-y-4 shadow-lg animate-in fade-in slide-in-from-top-2">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-base font-medium text-[#201A1C] hover:text-[#6B011B] border-b border-[#6B011B]/5"
                >
                  {link.name}
                </Link>
              ))}

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  if (onOpenTrackOrder) onOpenTrackOrder();
                }}
                className="py-2.5 text-left text-base font-semibold text-[#6B011B] border-b border-[#6B011B]/5 flex items-center gap-2"
              >
                <Truck className="w-4 h-4" />
                <span>Track Your Order</span>
              </button>
            </div>

            <div className="pt-4 text-xs text-[#7A6366] space-y-2">
              <div className="flex items-center gap-2 text-[#6B011B]">
                <ShieldCheck className="w-4 h-4" />
                <span className="font-medium">100% Discreet Packaging</span>
              </div>
              <p>Shipped in completely plain cardboard with zero lingerie logos or mentions.</p>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
