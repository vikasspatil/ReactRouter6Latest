import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk("products", async () => {
    const resp = await fetch("https://dummyjson.com/products");
    const jsonResp = await resp.json();
    return jsonResp.products;
});

const initialState = {
    item: [],
    status: undefined,
    isLoading: false,
    error: null
}

const productsSlice = createSlice({
    name: "productSlice",
    initialState,
    extraReducers: (builder) => {
        // API Call Started
        builder.addCase(fetchProducts.pending, (state) => {
            state.isLoading = true;
            state.status = "Loading";
        });

        // API Call Success
        builder.addCase(fetchProducts.fulfilled, (state, action) => {
            state.isLoading = false;
            state.status = "Succeeded";
            state.item = action.payload;
        });

        // API Call Rejected
        builder.addCase(fetchProducts.rejected, (state, action) => {
            state.isLoading = false;
            state.status = "Failed";
            state.error = action.error.message;
        });
    }
});

export default productsSlice.reducer