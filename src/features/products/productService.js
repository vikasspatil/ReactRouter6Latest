import { createAsyncThunk } from "@reduxjs/toolkit";
import { API_URL } from "../../constants/constants";

export const fetchProducts = createAsyncThunk(
    "products/fetchProducts",
    async (_, { rejectWithValue }) => {
        try {
            const resp = await fetch(`${API_URL}/products`);
            if (!resp.ok) {
                throw new Error("Failed to fetch products");
            }
            const jsonResp = await resp.json();
            return jsonResp.products;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);