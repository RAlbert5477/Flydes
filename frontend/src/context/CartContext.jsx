import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const useCart = () => {
  return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (item) => {
    const newItemId = Date.now();
    setCartItems([...cartItems, { ...item, quantity: 1, id: newItemId }]); 
  };

  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };
  
  const clearCart = () => {
    setCartItems([]);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => total + (parseFloat(item.price) * item.quantity), 0);
  };
  
  // ⬇️ NOWA FUNKCJA: Zwraca liczbę unikalnych przedmiotów w koszyku
  const getItemCount = () => {
      return cartItems.length;
  };


  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    clearCart,
    getTotalPrice,
    getItemCount, // ⬅️ Dodajemy nową funkcję do udostępnianych wartości
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};