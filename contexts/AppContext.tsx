import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { MenuItem, CartItem, Ticket, mockTickets } from '@/data/mockData';

// State interface
interface AppState {
  cart: CartItem[];
  tickets: Ticket[];
  isAuthenticated: boolean;
  currentEventId: string | null;
}

// Action types
type AppAction =
  | { type: 'ADD_TO_CART'; payload: MenuItem }
  | { type: 'REMOVE_FROM_CART'; payload: string }
  | { type: 'UPDATE_QUANTITY'; payload: { itemId: string; quantity: number } }
  | { type: 'CLEAR_CART' }
  | { type: 'ADD_TICKET'; payload: Ticket }
  | { type: 'SET_AUTHENTICATED'; payload: boolean }
  | { type: 'SET_CURRENT_EVENT'; payload: string | null };

// Initial state
const initialState: AppState = {
  cart: [],
  tickets: mockTickets,
  isAuthenticated: false,
  currentEventId: null,
};

// Reducer
function appReducer(state: AppState, action: AppAction): AppState {
  switch (action.type) {
    case 'ADD_TO_CART': {
      const existingItem = state.cart.find(ci => ci.item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(ci =>
            ci.item.id === action.payload.id
              ? { ...ci, quantity: ci.quantity + 1 }
              : ci
          ),
        };
      }
      return {
        ...state,
        cart: [...state.cart, { item: action.payload, quantity: 1 }],
      };
    }
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(ci => ci.item.id !== action.payload),
      };
    case 'UPDATE_QUANTITY': {
      if (action.payload.quantity <= 0) {
        return {
          ...state,
          cart: state.cart.filter(ci => ci.item.id !== action.payload.itemId),
        };
      }
      return {
        ...state,
        cart: state.cart.map(ci =>
          ci.item.id === action.payload.itemId
            ? { ...ci, quantity: action.payload.quantity }
            : ci
        ),
      };
    }
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    case 'ADD_TICKET':
      return { ...state, tickets: [...state.tickets, action.payload] };
    case 'SET_AUTHENTICATED':
      return { ...state, isAuthenticated: action.payload };
    case 'SET_CURRENT_EVENT':
      return { ...state, currentEventId: action.payload };
    default:
      return state;
  }
}

// Context
interface AppContextType {
  state: AppState;
  addToCart: (item: MenuItem) => void;
  removeFromCart: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  addTicket: (ticket: Ticket) => void;
  setAuthenticated: (value: boolean) => void;
  setCurrentEvent: (eventId: string | null) => void;
  cartTotal: number;
  cartItemCount: number;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Provider
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const addToCart = (item: MenuItem) => {
    dispatch({ type: 'ADD_TO_CART', payload: item });
  };

  const removeFromCart = (itemId: string) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: itemId });
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    dispatch({ type: 'UPDATE_QUANTITY', payload: { itemId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: 'CLEAR_CART' });
  };

  const addTicket = (ticket: Ticket) => {
    dispatch({ type: 'ADD_TICKET', payload: ticket });
  };

  const setAuthenticated = (value: boolean) => {
    dispatch({ type: 'SET_AUTHENTICATED', payload: value });
  };

  const setCurrentEvent = (eventId: string | null) => {
    dispatch({ type: 'SET_CURRENT_EVENT', payload: eventId });
  };

  const cartTotal = state.cart.reduce(
    (total, ci) => total + ci.item.price * ci.quantity,
    0
  );

  const cartItemCount = state.cart.reduce(
    (count, ci) => count + ci.quantity,
    0
  );

  return (
    <AppContext.Provider
      value={{
        state,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        addTicket,
        setAuthenticated,
        setCurrentEvent,
        cartTotal,
        cartItemCount,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

// Hook
export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
