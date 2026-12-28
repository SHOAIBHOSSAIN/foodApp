import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);
  const [toast, setToast] = useState("");
  const [currentOrder, setCurrentOrder] = useState(() => {
    try {
      return JSON.parse(window.localStorage.getItem("tomato-latest-order")) ?? null;
    } catch {
      return null;
    }
  });

  useEffect(() => {
    if (!toast) return undefined;
    const timer = window.setTimeout(() => setToast(""), 2500);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const addToCart = (food) => {
    setItems((current) => {
      const existing = current.find((item) => item._id === food._id);
      if (existing) {
        return current.map((item) =>
          item._id === food._id ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [...current, { ...food, quantity: 1 }];
    });

    setToast(`${food.name} added to your cart`);
  };

  const changeQuantity = (foodId, amount) => {
    setItems((current) =>
      current
        .map((item) =>
          item._id === foodId
            ? { ...item, quantity: item.quantity + amount }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const clearCart = () => {
    setItems([]);
    setToast("Order placed successfully!");
  };

  const createOrder = (customer) => {
    const order = {
      id: `TOM-${Date.now().toString().slice(-8)}`,
      items,
      customer,
      total: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
      createdAt: new Date().toISOString(),
      status: "confirmed",
    };
    window.localStorage.setItem("tomato-latest-order", JSON.stringify(order));
    setCurrentOrder(order);
    setItems([]);
    setToast("Order confirmed!");
    return order;
  };

  return (
    <CartContext.Provider value={{ items, addToCart, changeQuantity, clearCart, currentOrder, createOrder }}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed right-5 top-20 z-[60] rounded-lg bg-green-700 px-5 py-3 font-medium text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used inside CartProvider");
  return context;
}
