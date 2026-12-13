import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux"
import { fetchProducts } from "./productSlice";

export const Products = ({pagetitle}) => {
    const dispatch = useDispatch();
    useEffect(() => {
        dispatch(fetchProducts())
    }, []);
    const selector = useSelector((state) => state.products.item);
    console.log(selector);
    return(
        <>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            {selector.map((data) => (
                <div key={data.id}>
                    <p>{data.title}</p>
                    <pre>
                        {data.description}
                    </pre>
                    <img src={data.images} style={{"width":"50px", "height":"auto"}} />
                </div>
            ))}
        </>
    )
}