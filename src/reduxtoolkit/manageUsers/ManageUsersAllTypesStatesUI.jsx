import { useSelector, useDispatch } from "react-redux";

import {
    addUser, incrementUserCount, updateUserName, setLoading, setError
} from "./userSliceAllTypesStatesCode";

export const ManageUsersAllTypesStates = ({pagetitle}) => {
    const dispatch = useDispatch();
    const {
        users,
        count,
        name,
        isLoading,
        error
    } = useSelector((state) => state.usersAllTypesStatesReducers)
    return(
        <div>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <h3>Name: {name}</h3>
            <button type="button" onClick={() => dispatch(updateUserName("Rahul"))}>Update Name</button>
            <hr />
            <h3>Count: {count}</h3>
            <button type="button" onClick={() => dispatch(incrementUserCount())}>Increment</button>
            <hr />
            <button type="button" onClick={() => dispatch(addUser({id: Date.now(), name: "New User"}))}>Add User</button>
            <h3>User List</h3>
            {users.map((user)=>{
                <p key={user}>{user.name}</p>
            })}
            <hr />
            <button type="button" onClick={() => dispatch(setLoading(!isLoading))}>Toggle Loading</button>
            <p>Loading: {isLoading ? "Yes" : "No" }</p>
            <hr />
            <button type="button" onClick={() => dispatch(setError("Something went wrong"))}>Set Error</button>
            <p>Error: {error}</p>
            <hr />
        </div>
    )
}