import { ShopItem } from "@/Types/typeLib";
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type cartInitialState = {
  cart: {
    shirts: ShopItem[];
    shoes: ShopItem[];
    pants: ShopItem[];
    watches: ShopItem[];
  };
  credit: number
};

const initialState: cartInitialState = {
  cart: {
    shirts: [],
    shoes: [],
    pants: [],
    watches: [],
  },
  credit:0
};

const cartSlice = createSlice({
  name: "CartReducer",
  initialState,
  reducers: {
    addToShirts: (state, action: PayloadAction<ShopItem>) => {
      state.cart.shirts.push(action.payload);
      console.log("your Purchase was added to your cart");
    },
    addToShoes: (state, action: PayloadAction<ShopItem>) => {
      state.cart.shoes.push(action.payload);
      console.log("your Purchase was added to the Cart");
    },
  },
});

export const { addToShirts, addToShoes } = cartSlice.actions;

export default cartSlice.reducer;
