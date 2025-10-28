import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./cartSlice.jsx";
import productReducer from"./productSlice.jsx";
const store=configureStore({
    reducer:{
        cart:cartReducer,
        product:productReducer
    }
})  
export default store;
    