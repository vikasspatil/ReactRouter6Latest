import { useDispatch, useSelector } from "react-redux";

import { addUser } from "./usersSlice";
import { addToCart, removeFromCart, clearCart } from "./cartSlice";
import { addItem } from "./slice";

export const UserList = ({pagetitle}) => {
    // Store मध्ये Action पाठवण्यासाठी
    const dispatch = useDispatch();
    // Store मधून Data घेण्यासाठी
    const users = useSelector(
        (state) => state.users.users
    );
    const selector = useSelector(
        (state) => state.item.value
    )
    console.log("Item: ", selector);
    const cartItems = useSelector((state) => state.cart.items);
    const cartCount = cartItems.reduce(
        (total, item) => total + item.quantity,
        0
    );
    const handleAddUser = () => {
        dispatch(addUser({
            id: Date.now(),
            name: "Vikas"
        }))
    }
    const sampleProduct = {
        id: "learning-kit",
        name: "Learning Kit"
    };
    return(
        <>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <button type="button" onClick={handleAddUser}>Add User</button>
            {users.map((user) => (
                <p key={user.id}>
                    {user.name}
                </p>
            ))}
            <hr />
            <button type="button" onClick={() => dispatch(addItem())}>Add Item</button>
            <span></span>
            <hr />
            <section className="cart-demo" aria-labelledby="cart-demo-title">
                <h2 id="cart-demo-title">Cart demo</h2>
                <p>{cartCount} {cartCount === 1 ? "item" : "items"} in cart</p>
                <div className="cart-demo-actions">
                    <button
                        className="button-primary"
                        type="button"
                        onClick={() => dispatch(addToCart(sampleProduct))}
                    >
                        Add Learning Kit
                    </button>
                    <button
                        type="button"
                        onClick={() => dispatch(removeFromCart(sampleProduct.id))}
                        disabled={cartCount === 0}
                    >
                        Remove one
                    </button>
                    <button
                        type="button"
                        onClick={() => dispatch(clearCart())}
                        disabled={cartCount === 0}
                    >
                        Clear cart
                    </button>
                </div>
            </section>
        </>
    )
}