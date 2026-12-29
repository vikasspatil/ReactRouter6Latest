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
            // Before Quantity Add
            //state.items.push(action.payload);
            
            // 01 API मधून आलेल्या Same Product Object मध्ये quantity ही नवीन Property Add करायची आहे.
            // 02 ...action.payload – API मधील सर्व Properties आणि Values नवीन Object मध्ये Copy करेल.
            // 03 quantity: 1 – नवीन Quantity Property Add करेल.
            // Before
            // {id: 2, title: "Mobile", price: 15000}
            // After
            // {id: 2, title: "Mobile", price: 15000, quantity: 1}
            state.items.push({...action.payload, quantity: 1});            
            localStorage.setItem("cart", JSON.stringify(state.items));
        },
        removeProductItem: (state, action) => {
            const cartData = state.items.filter(item => item.id != action.payload.id);            
            //ही Line Redux Store मधील state.items Update करते.
            state.items = cartData;
            //ही Line Updated Cart Browser च्या LocalStorage मध्ये Save करते.
            localStorage.setItem("cart", JSON.stringify(cartData));
        },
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
        addProductQty: (state, action) => {
            const item = state.items.find((item) => item.id === action.payload.id);
            if (item) {
                item.quantity += 1;
            }
        },
        removeProductQty: (state, action) => {
            const item = state.items.find((item) => item.id === action.payload.id);
            if (item && item.quantity > 1) {
                item.quantity -= 1;
            }
        }
    }
});

export const { addProductItem, removeProductItem, addProductQty, removeProductQty } = addToCartItem.actions;
export default addToCartItem.reducer;