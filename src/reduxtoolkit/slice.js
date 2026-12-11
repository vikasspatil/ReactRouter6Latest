import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    value: 0
};

const itemSlice = createSlice({
    name: "item",
    initialState,
    reducers: {
        addItem: (state) => {
            state.value += 1;
        }
    }
});

export const { addItem } = itemSlice.actions;

export default itemSlice.reducer;