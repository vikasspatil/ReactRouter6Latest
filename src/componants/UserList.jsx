import { useDispatch, useSelector } from "react-redux";

import { addUser } from "../features/users/usersSlice";

export const UserList = ({pagetitle}) => {
    // Store मध्ये Action पाठवण्यासाठी
    const dispatch = useDispatch();
    // Store मधून Data घेण्यासाठी
    const users = useSelector(
        (state) => state.users.users
    );
    const handleAddUser = () => {
        dispatch(addUser({
            id: Date.now(),
            name: "Vikas"
        }))
    }
    return(
        <>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <button onClick={handleAddUser}>Add User</button>
            {users.map((user) => (
                <p key={user.id}>
                    {user.name}
                </p>
            ))}
        </>
    )
}