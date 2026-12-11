import { configureStore } from "@reduxjs/toolkit";

import userReducer from "./usersSlice";
import cartReducer from "./cartSlice";
import itemReducer from "./slice";
import userAllStates from "./manageUsers/userSliceAllTypesStatesCode";

export const store = configureStore({
    reducer: {
        users: userReducer,
        cart: cartReducer,
        item: itemReducer,
        usersAllTypesStatesReducers: userAllStates
    }
});