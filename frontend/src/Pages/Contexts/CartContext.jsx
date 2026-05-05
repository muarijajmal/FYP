import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart must be used within a CartProvider");
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem("elite_cart");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("elite_cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    if (!product || !product.id) return;

    // Ensure product has a price (fallback to 0 if missing)
    const secureProduct = {
      ...product,
      price: product.price || 0,
    };

    const isExisting = cart.some((item) => item.id === secureProduct.id);

    setCart((prev) => {
      const exists = prev.find((item) => item.id === secureProduct.id);
      if (exists) {
        return prev.map((item) =>
          item.id === secureProduct.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...secureProduct, quantity: 1 }];
    });

    if (isExisting) {
      toast.info(`${secureProduct.name} quantity increased`);
    } else {
      toast.success(`${secureProduct.name} added to bag`);
    }
  };

  const removeFromCart = (productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
    toast.error("Item removed from cart");
  };

  const updateQuantity = (productId, change) => {
    setCart((prev) =>
      prev.map((item) => {
        if (item.id === productId) {
          const newQty = Math.max(1, item.quantity + change);
          return { ...item, quantity: newQty };
        }
        return item;
      }),
    );
  };

  const clearCart = () => {
    setCart([]);
    localStorage.removeItem("elite_cart");
  };

  const cartTotal = cart.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 0),
    0,
  );
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartTotal,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
