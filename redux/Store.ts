import { configureStore } from "@reduxjs/toolkit";
import CartReducer from './CartSlice';


const StoreTree = configureStore({
    reducer:{
        Cart: CartReducer,
    }
})

export type StoreType = ReturnType<typeof StoreTree.getState>;