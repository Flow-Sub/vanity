import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { Product, CartItem } from '../types/product';
import { getLiveProduct } from '../data/products';
import { availableProductSizes, colorsForSize, normalizeSize } from '../lib/braSizing';
import { FREE_SHIPPING_THRESHOLD, fulfillmentFee, type Fulfillment } from '../lib/fulfillment';

interface CartContextType {
  items: CartItem[];
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addToCart: (product: Product, size: string, color?: string, quantity?: number) => void;
  addItemsToCart: (items: CartItem[]) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  changeQuantity: (productId: string, size: string, color: string, delta: number) => void;
  clearCart: () => void;
  itemCount: number;
  subtotal: number;
  shippingFee: number;
  remainingForFreeShipping: number;
  fulfillment: Fulfillment;
  setFulfillment: (fulfillment: Fulfillment) => void;
  isCheckoutOpen: boolean;
  openCheckout: () => void;
  closeCheckout: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

function matchesVariant(item: CartItem, productId: string, size: string, color: string) {
  return item.product.id === productId && normalizeSize(item.size) === normalizeSize(size) && item.color === color;
}

export function remainingProductStock(product: Product, items: CartItem[]) {
  const reserved = items.reduce((total, item) => total + (item.product.id === product.id ? item.quantity : 0), 0);
  return Math.max(0, (product.stock ?? Infinity) - reserved);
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
  const [fulfillment, setFulfillment] = useState<Fulfillment>(() => {
    try {
      return localStorage.getItem('vanity_fulfillment') === 'pickup' ? 'pickup' : 'shipping';
    } catch {
      return 'shipping';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('vanity_fulfillment', fulfillment);
    } catch {
      // storage unavailable
    }
  }, [fulfillment]);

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
                live.whiteBgImage !== item.product.whiteBgImage ||
                live.stock !== item.product.stock ||
                live.inStock !== item.product.inStock ||
                JSON.stringify(live.colors) !== JSON.stringify(item.product.colors) ||
                JSON.stringify(live.availableSizes) !== JSON.stringify(item.product.availableSizes))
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

  const addItemsToCart = (selection: CartItem[]) => {
    setItems((current) => {
      const updated = [...current];
      for (const { product, size: rawSize, color, quantity } of selection) {
        const size = normalizeSize(rawSize);
        if (!Number.isSafeInteger(quantity) || quantity < 1 || quantity > remainingProductStock(product, updated) ||
            !availableProductSizes(product).includes(size) || !colorsForSize(product, size).some((option) => option.name === color)) {
          return current;
        }

        const index = updated.findIndex((item) => matchesVariant(item, product.id, size, color));
        if (index === -1) updated.push({ product, size, color, quantity });
        else updated[index] = { product, size, color, quantity: updated[index].quantity + quantity };
      }
      return updated;
    });
  };

  const addToCart = (product: Product, size: string, color?: string, quantity = 1) => {
    const selectedColor = color || colorsForSize(product, normalizeSize(size))[0]?.name;
    if (selectedColor) addItemsToCart([{ product, size, color: selectedColor, quantity }]);
  };

  const removeFromCart = (productId: string, size: string, color: string) => {
    setItems((prev) => prev.filter((item) => !matchesVariant(item, productId, size, color)));
  };

  const changeQuantity = (productId: string, size: string, color: string, delta: number) => {
    setItems((prev) => prev.map((item) =>
      matchesVariant(item, productId, size, color) && delta <= remainingProductStock(item.product, prev) && (delta <= 0 || item.product.inStock)
        ? { ...item, quantity: item.quantity + delta }
        : item,
    ).filter((item) => item.quantity > 0));
  };

  const clearCart = () => {
    setItems([]);
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingFee = fulfillmentFee(fulfillment, subtotal);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  return (
    <CartContext.Provider
      value={{
        items,
        isOpen,
        openCart,
        closeCart,
        addToCart,
        addItemsToCart,
        removeFromCart,
        changeQuantity,
        clearCart,
        itemCount,
        subtotal,
        shippingFee,
        remainingForFreeShipping,
        fulfillment,
        setFulfillment,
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
