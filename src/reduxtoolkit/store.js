import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "./basicExample/cartSlice";
import userAllStates from "./manageUsers/userSliceAllTypesStatesCode";
import productSlice from "./productsExample/productSlice";

export const store = configureStore({
    reducer: {
        cart: cartReducer,
        abcd: userAllStates,
        products: productSlice
    }
});