import { useDispatch, useSelector } from "react-redux";

import { addItem, removeItem, clearAllItems } from "./cartSlice";

export const UserList = ({pagetitle}) => {
    // Store मध्ये Action पाठवण्यासाठी
    const dispatch = useDispatch();
    // Store मधून Data घेण्यासाठी
    const selector = useSelector((state) => state.cart.value);
    
    return(
        <>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />            
            <section className="cart-demo" aria-labelledby="cart-demo-title">
                <h2 id="cart-demo-title">Cart demo</h2>
                <p>{selector} {selector === 1 ? "item" : "items"} in cart</p>
                <div className="cart-demo-actions">
                    <button type="button" className="button-primary" onClick={() => dispatch(addItem(1))}>Add to Cart</button>
                    <button type="button" onClick={() => dispatch(removeItem())} disabled={selector === 0}>Remove</button>
                    <button type="button" onClick={() => dispatch(clearAllItems())} disabled={selector === 0}>Clear cart</button>
                </div>
            </section>
        </>
    )
}