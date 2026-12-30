import { configureStore } from "@reduxjs/toolkit";

import cartReducer from "../reduxtoolkit/basicExample/cartSlice";
import userAllStates from "../reduxtoolkit/manageUsers/userSliceAllTypesStatesCode";
import productSlice from "../reduxtoolkit/productsExample/productSlice";
import productCardSlice from "../reduxtoolkit/productsExample/productCartSlice";

export const store = configureStore({
    reducer: {
        cart: cartReducer,
        abcd: userAllStates,
        products: productSlice,
        productItem: productCardSlice
    }
});