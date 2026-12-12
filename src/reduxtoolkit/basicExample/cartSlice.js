import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: 0
};

const addToCart = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addItem: (state, action) => {
            console.log("payload:", state.value + " : " + action.payload);
            state.value += 1;
        },
        removeItem: (state, action) => {
            state.value > 0 ? state.value -= 1 : null;
        },
        clearAllItems: (state) => {
            state.value = 0
        }
    }
});

export const { addItem, removeItem, clearAllItems } = addToCart.actions;

export default addToCart.reducer;
