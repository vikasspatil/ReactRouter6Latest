import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk("productitems", async () => {
    const resp = await fetch("https://dummyjson.com/products");
    const jsonResp = await resp.json();
    console.log(jsonResp);
    return jsonResp.products;
});
//01
// Code मधील "productitems" हे createAsyncThunk() चे पहिले Argument म्हणजे Action Type Prefix आहे.
// हे Browser Console मधील Redux Tab मध्ये API ची स्थिती (Status) दाखवते.
// - productitems/pending
// - productitems/fulfilled
// - productitems/rejected
// 02
// jsonResp.products मधील products हे नाव API Response मधील property चे नाव आहे. ते तुम्ही थेट बदलू शकत नाही.
// products: Array(30) [{},{}]. API Response मधील Products Array आहे. म्हणजे jsonResp.products.

const initialState = {
    item: [],
    status: undefined,
    isLoading: false,
    error: null
}
// extraReducers: (builder) हे Redux Toolkit मधील createSlice() चे एक property आहे.
// याचा उपयोग प्रामुख्याने createAsyncThunk मधून तयार होणाऱ्या Actions (pending, fulfilled, rejected) Handle करण्यासाठी होतो.
// builder हा Redux Toolkit कडून extraReducers ला दिलेला एक Parameter (Object) आहे.
// builder च्या मदतीने आपण तिन्ही Actions एकामागून एक Register केले आहेत.
// कारण builder हे फक्त Parameter चे नाव आहे. तुम्ही त्याला abc, myBuilder असे कोणतेही नाव देऊ शकता.
// लक्षात ठेवा: builder हे JavaScript चे Reserved Keyword नाही. ते Redux Toolkit कडून मिळणाऱ्या Parameter ला दिलेले नाव आहे.
// addCase() – एखादा Action Handle करण्यासाठी वापरली जाणारी Method.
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