import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    users: [],
    count: 0
};

const usersSlice = createSlice({
    name: "users",

    initialState,

    reducers: {
        addUser: (state, action) => {
            state.users.push(action.payload);
            state.count = state.users.length;
        }
    }
});

export const { addUser } = usersSlice.actions;

export default usersSlice.reducer