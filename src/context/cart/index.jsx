import React, { createContext, useContext, useState, useEffect } from 'react';
import { useAuth } from '../auth';
import { mockProducts, mockOrders } from '../../data/mockData';

const CartContext = createContext(null);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const { user, addLoyaltyPoints } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [isOpen, setIsOpen] = useState(false);

  // Load cart from localStorage on mount
  useEffect(() => {
    if (user) {
      const storedCart = localStorage.getItem(`nutricart_cart_${user.id}`);
      if (storedCart) {
        setCartItems(JSON.parse(storedCart));
      }
    } else {
      setCartItems([]);
    }
  }, [user]);

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem(`nutricart_cart_${user.id}`, JSON.stringify(cartItems));
    }
  }, [cartItems, user]);

  const addItem = (productId, quantity = 1) => {
    if (!user) {
      throw new Error('Must be logged in to add items to cart');
    }

    const product = mockProducts.find(p => p.id === productId);
    if (!product || product.stock < quantity) {
      return { success: false, message: 'Product not available or insufficient stock' };
    }

    setCartItems(prev => {
      const existingItem = prev.find(item => item.productId === productId);
      if (existingItem) {
        return prev.map(item =>
          item.productId === productId
            ? { ...item, quantity: Math.min(item.quantity + quantity, product.stock) }
            : item
        );
      }
      return [...prev, { productId, quantity, price: product.price, addedAt: Date.now() }];
    });

    return { success: true };
  };

  const removeItem = (productId) => {
    setCartItems(prev => prev.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeItem(productId);
      return;
    }

    const product = mockProducts.find(p => p.id === productId);
    if (product && quantity > product.stock) {
      return { success: false, message: 'Quantity exceeds available stock' };
    }

    setCartItems(prev =>
      prev.map(item =>
        item.productId === productId ? { ...item, quantity } : item
      )
    );

    return { success: true };
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const getCartTotals = () => {
    const subtotal = cartItems.reduce((sum, item) => {
      const product = mockProducts.find(p => p.id === item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);

    const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    // Shipping is free over $50, otherwise $5.99
    const shipping = subtotal >= 50 ? 0 : 5.99;

    // Tax is 10%
    const tax = subtotal * 0.1;

    const total = subtotal + shipping + tax;

    return { subtotal, shipping, tax, total, itemCount };
  };

  const getItemsWithDetails = () => {
    return cartItems.map(item => {
      const product = mockProducts.find(p => p.id === item.productId);
      return {
        ...item,
        product
      };
    }).filter(item => item.product);
  };

  const openCart = () => setIsOpen(true);
  const closeCart = () => setIsOpen(false);
  const toggleCart = () => setIsOpen(prev => !prev);

  const value = {
    items: cartItems,
    itemCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
    getCartTotals,
    getItemsWithDetails,
    isOpen,
    openCart,
    closeCart,
    toggleCart
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};
