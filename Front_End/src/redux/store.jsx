import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./features/cart/cartSlice.jsx";

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
});

store.subscribe(() => {
  try {
    localStorage.setItem("cart", JSON.stringify(store.getState().cart));
  } catch {
    // ignore storage errors
  }
});