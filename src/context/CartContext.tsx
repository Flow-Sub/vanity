import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Product, CartItem } from '../types/product';
import { getLiveProduct } from '../data/products';
import { availableProductSizes, colorsForSize, normalizeSize } from '../lib/braSizing';

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, size: string, color?: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  changeQuantity: (productId: string, size: string, color: string, delta: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  freeShippingThreshold: number;
  remainingForFreeShipping: number;
  isCheckoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const FREE_SHIPPING_THRESHOLD = 3500;
const STANDARD_SHIPPING_FEE = 199;

function matchesVariant(item: CartItem, productId: string, size: string, color: string) {
  return item.product.id === productId && normalizeSize(item.size) === normalizeSize(size) && item.color === color;
}

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('vanity_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isOpen, setIsOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  useEffect(() => {
    try {
      localStorage.setItem('vanity_cart', JSON.stringify(items));
    } catch {
      // storage unavailable
    }
  }, [items]);

  // Keep cart items synchronized with live product updates from Admin
  useEffect(() => {
    const handleDataUpdate = (e: Event) => {
      const ce = e as CustomEvent<{ type: string }>;
      if (ce.detail?.type === 'products') {
        setItems((currentItems) => {
          let hasChanges = false;
          const updated = currentItems.map((item) => {
            const live = getLiveProduct(item.product.id);
            if (
              live &&
              (live.price !== item.product.price ||
                live.name !== item.product.name ||
                live.whiteBgImage !== item.product.whiteBgImage)
            ) {
              hasChanges = true;
              return { ...item, product: live };
            }
            return item;
          });
          return hasChanges ? updated : currentItems;
        });
      }
    };

    window.addEventListener('vanity_data_updated', handleDataUpdate);
    return () => window.removeEventListener('vanity_data_updated', handleDataUpdate);
  }, []);

  const openCart = () => setIsOpen(true);
  const closeCart = useCallback(() => setIsOpen(false), []);
  const openCheckout = () => {
    setIsOpen(false);
    setIsCheckoutOpen(true);
  };
  const closeCheckout = () => setIsCheckoutOpen(false);

  const addToCart = (product: Product, size: string, color?: string, quantity: number = 1) => {
    const selectedSize = normalizeSize(size);
    const colors = colorsForSize(product, selectedSize);
    const selectedColor = color || colors[0]?.name;
    if (!availableProductSizes(product).includes(selectedSize) || !colors.some((option) => option.name === selectedColor) || !selectedColor) return;

    setItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) => matchesVariant(item, product.id, selectedSize, selectedColor)
      );

      if (existingIndex > -1) {
        return prev.map((item, index) =>
          index === existingIndex ? { ...item, quantity: item.quantity + quantity } : item,
        );
      }

      return [...prev, { product, size: selectedSize, color: selectedColor, quantity }];
    });
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setItems((prev) => prev.filter((item) => !matchesVariant(item, productId, size, color)));
  };

  const changeQuantity = (productId: string, size: string, color: string, delta: number) => {
    setItems((prev) => prev.map((item) =>
      matchesVariant(item, productId, size, color) ? { ...item, quantity: item.quantity + delta } : item,
    ).filter((item) => item.quantity > 0));
  };

  const clearCart = () => {
    setItems([]);
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : STANDARD_SHIPPING_FEE;
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        addToCart,
        removeFromCart,
        changeQuantity,
        clearCart,
        itemCount,
        subtotal,
        shippingFee,
        freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
        remainingForFreeShipping,
        isCheckoutOpen,
        openCheckout,
        closeCheckout,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
