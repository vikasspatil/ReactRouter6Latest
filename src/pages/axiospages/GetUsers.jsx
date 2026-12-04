
import React, { useEffect, useState } from "react";
import axios from "axios";

export const  GetUsers = () => {

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const getUsers = async () => {
        try {
            const response = await axios.get(
                "https://jsonplaceholder.typicode.com/users"
            );
            setUsers(response.data);
        } catch (error) {
            console.log(error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getUsers();
    }, []);

    if (loading) {
        return <h3>Loading...</h3>;
    }

    return (
        <div>
            <h2>Users List</h2>

            {users.map((user) => (
                <p key={user.id}>
                    <b>Name:</b> {user.name} - <b>Email:</b> {user.email}
                </p>
            ))}
        </div>
    );
}
