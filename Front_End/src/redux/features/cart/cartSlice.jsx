import { createSlice } from "@reduxjs/toolkit";

const emptyCart = {
  products: [],
  selectedItems: 0,
  totalPrice: 0,
};

const loadCart = () => {
  try {
    const saved = localStorage.getItem("cart");
    return saved ? JSON.parse(saved) : emptyCart;
  } catch {
    return emptyCart;
  }
};

const initialState = loadCart();

const updateTotals = (state) => {
  state.selectedItems = state.products.reduce(
    (total, item) => total + item.quantity,
    0
  );
  state.totalPrice = state.products.reduce(
    (total, item) => total + item.quantity * item.price,
    0
  );
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
  const existing = state.products.find(
    (item) => item._id === action.payload._id
  );
  if (existing) {
    existing.quantity += 1;
  } else {
    state.products.push({ ...action.payload, quantity: 1 });
  }
  updateTotals(state);
},
removeFromCart: (state, action) => {
  state.products = state.products.filter(
    (item) => item._id !== action.payload
  );
  updateTotals(state);
},
increaseQuantity: (state, action) => {
  const item = state.products.find((p) => p._id === action.payload);
  if (item) item.quantity += 1;
  updateTotals(state);
},
decreaseQuantity: (state, action) => {
  const item = state.products.find((p) => p._id === action.payload);
  if (item && item.quantity > 1) item.quantity -= 1;
  updateTotals(state);
},
clearCart: (state) => {
  state.products = [];
  state.selectedItems = 0;
  state.totalPrice = 0;
},
  },
});

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart
} = cartSlice.actions;

export default cartSlice.reducer;