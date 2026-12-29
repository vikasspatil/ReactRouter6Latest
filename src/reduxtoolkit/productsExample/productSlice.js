import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk("productitems", async () => {
    const resp = await fetch("https://dummyjson.com/products");
    const jsonResp = await resp.json();
    console.log(jsonResp);
    return jsonResp.products;
});
//01
//तुमच्या Code मधील "productitems" हे createAsyncThunk() चे पहिले Argument म्हणजे Action Type Prefix आहे.
// he browser console chya Redux tab madhe API che status show karte.
//- productitems/pending
//- productitems/fulfilled
//- productitems/rejected
//02
//jsonResp.products मधील products हे नाव API Response मधील property चे नाव आहे. ते तुम्ही थेट बदलू शकत नाही.
//products: Array(30) [{},{}]. API Response मधील Products Array आहे. म्हणजे jsonResp.products.

const initialState = {
    item: [],
    status: undefined,
    isLoading: false,
    error: null
}
//extraReducers: (builder) हे Redux Toolkit मधील createSlice() चे एक property आहे.
//याचा उपयोग प्रामुख्याने createAsyncThunk मधून तयार होणाऱ्या Actions (pending, fulfilled, rejected) Handle करण्यासाठी होतो.
//builder हा Redux Toolkit कडून extraReducers ला दिलेला एक Parameter (Object) आहे.
//addCase() – एखादा Action Handle करण्यासाठी वापरली जाणारी Method.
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