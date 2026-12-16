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
        },
        removeProductItem: (state, action) => {
            const cartData = state.items.filter(item => item.id != action.payload.id);            
            state.items = cartData;
            localStorage.setItem("cart", JSON.stringify(cartData));
        }
        /* 
        यामध्ये:
        - state.items – Cart मधील सर्व Products.
        - filter() – प्रत्येक Product तपासते.
        - item.id – Product ची ID.
        - action.payload.id – Remove करायच्या Product ची ID.
        - != – दोन्ही ID वेगळ्या आहेत का ते तपासते.
        Condition True असेल तर Product नवीन Array मध्ये ठेवला जातो. False असेल तर तो Product Remove होतो.
        state.items = [
            { id: 1, title: "Mobile" },
            { id: 2, title: "Laptop" },
            { id: 3, title: "Keyboard" }
        ];
        action.payload = { id: 2 }; Remove ID
        filter() Execute झाल्यावर:
        [
            { id: 1, title: "Mobile" },
            { id: 3, title: "Keyboard" }
        ]
        "cartData" नवीन Array Redux State मधील items मध्ये Update करते.
        localStorage.setItem("cart", JSON.stringify(cartData));
        */
    }
});

export const { addProductItem, removeProductItem } = addToCartItem.actions;
export default addToCartItem.reducer;