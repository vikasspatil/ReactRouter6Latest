import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "./basicExample/cartSlice";
import userAllStates from "./manageUsers/userSliceAllTypesStatesCode";
import productSlice from "./productsExample/productSlice";
import productCardSlice from "./productsExample/productCartSlice";

export const store = configureStore({
    reducer: {
        cart: cartReducer,
        abcd: userAllStates,
        products: productSlice,
        productItem: productCardSlice
    }
});