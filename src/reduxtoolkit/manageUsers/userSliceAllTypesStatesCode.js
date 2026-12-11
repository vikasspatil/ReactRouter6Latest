import { createSlice } from "@reduxjs/toolkit";
import { act } from "react";

const initialState = {
    users: [],
    count: 0,
    name: "Vikas",
    isLoading: false,
    error: null
}

const userSliceAllTypesStates = createSlice ({
    name: "usersAllTypesStatesReducers",
    initialState,
    reducers: {
        // Array
        addUser: (state, action) => {
            state.users.push(action.payload);
        },
        // Number
        incrementUserCount: (state) => {
            state.count += 1;
        },
        // String
        updateUserName: (state, action) => {
            state.name = action.payload;
        },
        // Boolean
        setLoading: (state, action) => {
            state.isLoading = action.payload;
        },
        // Null / Error
        setError: (state, action) => {
            state.error = action.payload;
        }
    }
});

export const { addUser, incrementUserCount, updateUserName, setLoading, setError } = userSliceAllTypesStates.actions;
export default userSliceAllTypesStates.reducer;