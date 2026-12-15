import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    //Without localStorage
    //items: []
    //With localStorage
    items: localStorage.getItem("cart") ? JSON.parse(localStorage.getItem("cart")) : []
}

export const addToCartItem = createSlice({
    name: "cartItem",
    initialState,
    reducers: {
        addProductItem: (state, action) => {
            state.items.push(action.payload);
            console.log(action.payload);
            localStorage.setItem("cart", JSON.stringify(state.items));
        }
    }
});

export const { addProductItem } = addToCartItem.actions;
export default addToCartItem.reducer;