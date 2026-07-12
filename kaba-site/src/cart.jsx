import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);
export const useCart = () => useContext(CartContext);

const STORAGE_KEY = "kaba-cart";

function loadCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(loadCart);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (item) => {
    setItems(prev => {
      const idx = prev.findIndex(i => i.slug === item.slug && i.size === item.size);
      if (idx > -1) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + item.qty };
        return next;
      }
      return [...prev, item];
    });
  };

  const updateQty = (slug, size, qty) => {
    setItems(prev => prev.map(i => (i.slug === slug && i.size === size) ? { ...i, qty: Math.max(1, qty) } : i));
  };

  const removeItem = (slug, size) => {
    setItems(prev => prev.filter(i => !(i.slug === slug && i.size === size)));
  };

  const clearCart = () => setItems([]);

  const count = items.reduce((sum, i) => sum + i.qty, 0);

  return (
    <CartContext.Provider value={{ items, addItem, updateQty, removeItem, clearCart, count }}>
      {children}
    </CartContext.Provider>
  );
}
