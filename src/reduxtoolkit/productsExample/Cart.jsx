import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeProductItem, addProductQty, removeProductQty } from "./productCartSlice";
import cartstyle from "../../productCart.module.css";

export const Cart = ({pagetitle}) => {
    const[loading, setLoading] = useState(true);
    const cartItemSelector = useSelector((state) => state.productItem.items);
    //console.log("Cart Items: ", cartItemSelector);
    const dispatch = useDispatch();

    useEffect(() => {
        setLoading(false);
    }, [cartItemSelector]);

    // Total Items
    const totalItems = cartItemSelector.reduce(
        (total, item) => total + item.quantity, 0
    );
    // Subtotal
    const subTotal = cartItemSelector.reduce(
        (total, item) => total + (item.price * item.quantity), 0
    );
    // Shipping
    const shipping = 100;
    // Grand Total
    const grandTotal = subTotal + shipping;

    return(
        <>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        {loading && <h3>Loading Product Items...</h3>}
                        <div className={cartstyle["cart-container"]}>
                            <div className={cartstyle["cart-layout"]}>
                                {/* Cart Items */}
                                <div className={cartstyle["cart-items"]}>
                                    {cartItemSelector.map((product) => (
                                        <div className={cartstyle["cart-item"]} key={product.id}>
                                            <div className={cartstyle["cart-image"]}>
                                                <img src={product.images} alt={product.name} />
                                            </div>
                                            <div className={cartstyle["cart-details"]}>
                                                <h3>{product.title}</h3>
                                                <p className={cartstyle["cart-price"]}>
                                                    ₹{product.price.toLocaleString("en-IN")}
                                                </p>
                                                <div className={cartstyle["cart-quantity"]}>
                                                    <button type="button" onClick={() => dispatch(removeProductQty(product))}>-</button>
                                                    <span>{product.quantity}</span>
                                                    <button type="button" onClick={() => dispatch(addProductQty(product))}>+</button>
                                                </div>
                                            </div>
                                            <div className={cartstyle["cart-item-total"]}>
                                                <strong>
                                                    ₹{(product.price * product.quantity).toLocaleString("en-IN")}
                                                </strong>

                                                <button type="button" onClick={() => dispatch(removeProductItem(product))} className={cartstyle["remove-btn"]}>
                                                    Remove
                                                </button>
                                            </div>
                                        </div>
                                    ))}

                                </div>

                                {/* Cart Summary */}
                                <div className={cartstyle["cart-summary"]}>
                                    <h3>Order Summary</h3>
                                    <div className={cartstyle["summary-row"]}>
                                        <span>Total Items</span>
                                        <strong>{totalItems}</strong>
                                    </div>
                                    <div className={cartstyle["summary-row"]}>
                                        <span>Subtotal</span>
                                        <strong>₹{subTotal.toLocaleString("en-IN")}</strong>
                                    </div>
                                    <div className={cartstyle["summary-row"]}>
                                        <span>Shipping</span>
                                        <strong>{shipping}</strong>
                                    </div>
                                    <hr />
                                    <div className={cartstyle["summary-total"]}>
                                        <span>Grand Total</span>
                                        <strong>₹{grandTotal.toLocaleString("en-IN")}</strong>
                                    </div>
                                    <button type="button" className={cartstyle["checkout-btn"]}>
                                        Proceed to Checkout
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}