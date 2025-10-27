import React from 'react';
import { toast } from 'react-toastify'; // <-- Added import

import { calculatePriceDetails } from 'utils.js/product';

const CartStateContext = React.createContext();
const CartDispatchContext = React.createContext();

function cartReducer(state, action) {
  switch (action.type) {
    case 'increment': {
      const product = action.payload;
      const currentEntry = state.products[product.id];
      let newEntry;
      if (currentEntry) {
        newEntry = {
          ...currentEntry,
          quantity: currentEntry.quantity + 1,
        };
        toast.warning('Quantity increased!'); // <-- Toast for quantity increase
      } else {
        newEntry = {
          ...product,
          quantity: 1,
        };
        toast.success('Item added to cart!'); // <-- Toast for new item add
      }

      const { finalPrice } = calculatePriceDetails(product.price);
      return {
        ...state,
        totalQuantity: state.totalQuantity + 1,
        totalPrice: state.totalPrice + finalPrice,
        products: {
          ...state.products,
          [product.id]: newEntry,
        },
      };
    }
    case 'decrement': {
      const product = action.payload;
      const currentEntry = state.products[product.id];
      if (!currentEntry) return state;

      let newEntry;
      if (currentEntry.quantity === 1) {
        newEntry = null;
        toast.info('Item removed from cart!'); // <-- Toast for remove
      } else {
        newEntry = {
          ...currentEntry,
          quantity: currentEntry.quantity - 1,
        };
        toast.warning('Quantity decreased!'); // <-- Toast for decrease
      }

      const { finalPrice } = calculatePriceDetails(product.price);
      return {
        ...state,
        totalQuantity: state.totalQuantity - 1,
        totalPrice: state.totalPrice - finalPrice,
        products: {
          ...state.products,
          [product.id]: newEntry,
        },
      };
    }
    default: {
      throw new Error(`Unhandled action type: ${action.type}`);
    }
  }
}

function CartProvider({ children }) {
  const [state, dispatch] = React.useReducer(cartReducer, {
    products: {},
    totalQuantity: 0,
    totalPrice: 0,
  });
  return (
    <CartStateContext.Provider value={state}>
      <CartDispatchContext.Provider value={dispatch}>
        {children}
      </CartDispatchContext.Provider>
    </CartStateContext.Provider>
  );
}

function useCartState() {
  const context = React.useContext(CartStateContext);
  if (context === undefined) {
    throw new Error('useCartState must be used within a CartProvider'); // <-- Corrected error message
  }
  return context;
}

function useCartDispatch() {
  const context = React.useContext(CartDispatchContext);
  if (context === undefined) {
    throw new Error('useCartDispatch must be used within a CartProvider'); // <-- Corrected error message
  }
  return context;
}

export { CartProvider, useCartState, useCartDispatch };
