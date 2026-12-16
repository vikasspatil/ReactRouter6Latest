import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { fetchProducts } from "./productSlice";
import { addProductItem, removeProductItem } from "./productCartSlice";
import productstyle from "../../productGrid.module.css";

export const Products = ({pagetitle}) => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchProducts())
    }, []);
    
    //const productSelector = useSelector((state) => state.products.item);
    //const isLoadingMsg = useSelector((state) => state.products.isLoading);
    //const errorMsg = useSelector((state) => state.products.error);

    // Alternative: एकाच useSelector मध्ये सर्व State घेऊ शकता.
    const { item, isLoadingMsg, errorMsg } = useSelector((state) => state.products);
    console.log(item, isLoadingMsg, errorMsg);
        
    const cartItemSelector = useSelector((state) => state.productItem.items);
    return(
        <>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            {isLoadingMsg && <h3>Loading Products...</h3>}
            <div className={productstyle["product-grid"]}>
                {!isLoadingMsg && item.map((product) => (

                    <div className={productstyle["product-card"]} key={product.id}>
                        <div className={productstyle["product-image"]}>
                            <img src={product.images} alt={product.name} />
                        </div>

                        <div className={productstyle["product-content"]}>

                            <h3>{product.name}</h3>

                            <div className={productstyle["product-rating"]}>
                                {/* <span>★</span>
                                <span>★</span>
                                <span>★</span>
                                <span>★</span>
                                <span>☆</span>
                                <small>({product.rating})</small> */}
                                {/* currentval is not used */}
                                {Array.from({ length: 5 }, (currentval, index) => (
                                    <span key={index}>
                                        {index < Math.floor(product.rating) ? "★" : "☆"}
                                    </span>
                                ))}

                                <small>({product.rating})</small>
                            </div>

                            <h4>₹{product.price.toLocaleString("en-IN")}</h4>

                            <div className={productstyle["product-buttons"]}>
                                <button className={productstyle["details-btn"]} onClick={() => handleDetails(product)}>Details</button>

                                {
                                    //अधिक सोपी पद्धत: find() ऐवजी some() वापरू शकता. कारण तुम्हाला फक्त Product Cart मध्ये आहे की नाही हे तपासायचे आहे.
                                    //cartItemSelector.some((cartItem) => cartItem.id === product.id);
                                    cartItemSelector.find((cartItem) => cartItem.id === product.id) ? (
                                        <button type="button" className={productstyle["remove-btn"]} onClick={() => dispatch(removeProductItem(product))}>Remove from Cart</button>
                                    ) : (
                                        <button type="button" className={productstyle["cart-btn"]} onClick={() => dispatch(addProductItem(product))}>Add to Cart</button>
                                    )
                                }
                                
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            {/* {!isLoadingMsg && item.map((data) => (
                <div key={data.id}>
                    <p>{data.title}</p>
                    <pre>
                        {data.description}
                    </pre>
                    <img src={data.images} style={{"width":"50px", "height":"auto"}} />
                </div>
            ))} */}

            {errorMsg && <p>{error}</p>}
        </>
    )
}