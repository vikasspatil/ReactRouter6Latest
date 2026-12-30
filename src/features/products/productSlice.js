import { createSlice } from "@reduxjs/toolkit";
import { PRODUCT_STATUS } from "../../constants/constants";
import { fetchProducts } from "./productService";

const initialState = {
    item: [],
    status: PRODUCT_STATUS.IDLE,
    isLoading: false,
    error: null
}

export const productsSlice = createSlice({
    name: "productSlice",
    initialState,
    extraReducers: (builder) => {
        // API Call Started
        builder.addCase(fetchProducts.pending, (state) => {
            state.isLoading = true;
            state.status = PRODUCT_STATUS.LOADING;
        });

        // API Call Success
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.isLoading = false;
            state.status = PRODUCT_STATUS.SUCCESS;
            state.item = action.payload;
        });

        // API Call Rejected
        builder.addCase(fetchProducts.rejected, (state, action) => {
            state.isLoading = false;
            state.status = PRODUCT_STATUS.FAILED;
            state.error = action.payload || action.error.message;
        });
    }
})

