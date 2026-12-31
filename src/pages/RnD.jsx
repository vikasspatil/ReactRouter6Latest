import { useState } from "react"
import { Counter } from "../componants/Counter";

export const RnD = ({pagetitle}) => {
    const [name, setName] = useState("Vishal");
    const [count, setCount] = useState(0);
    const [showcontent, setShowcontent] = useState(true);
    //Normal Function
    function clickButton(){
        setName("Amol");
    }
    //Fat Arrow Function
    const clickButtonFArrow=()=>{
        setName("Shekhar");
    }
    // Update Count and send data using props    
    const counter=()=>{
        setCount(count+1);
    }

    const products = [
        { id: 1, name: "Laptop", price: 50000, category: "Electronics" },
        { id: 2, name: "Mobile", price: 20000, category: "Electronics" },
        { id: 3, name: "Shoes", price: 3000, category: "Fashion" },
        { id: 4, name: "Watch", price: 5000, category: "Fashion" },
        { id: 5, name: "Tablet", price: 15000, category: "Electronics" }
    ];

    // Task 1: Filter Electronics Products
    const filterproduct = products.filter((item) => item.category === "Electronics");
    console.log(filterproduct);

    // Task 2: Products above 10000
    const findproducts = products.filter((item) => item.price > 10000);
    console.log(findproducts);

    // Task 3: Calculate Total Price
    const producttotal = products.reduce((total, item) => total + item.price, 0);
    console.log(producttotal);

    // Task 4: Sort Products by Price
    // Low to High (Ascending) - creates a new sorted array
    const lowToHigh = products.sort((a, b) => a.price - b.price);
    console.log(lowToHigh);
    // High to Low (Descending) - creates a new sorted array
    const highToLow = products.toSorted((a, b) => b.price - a.price);    
    console.log(highToLow);

    // Task 5: Category Wise Total
    const categoryTotals = products.reduce((acc, item) => {
        // Initialize the category at 0 if it doesn't exist yet, then add the price
        acc[item.category] = (acc[item.category] || 0) + item.price;
        return acc;
    }, {});

    console.log(categoryTotals);
    //Task 6: प्रत्येक Product ची Total Price काढा.
    const productwiseprice = products.filter((item) => item.category === "");

    //Task 7: संपूर्ण Shopping Cart ची Grand Total काढा.
    // Group by product name and calculate product-wise totals
    const productWiseSummary = products.reduce((acc, item) => {
    if (!acc[item.name]) {
        acc[item.name] = {
            unitPrice: item.price,
            totalQty: 0,
            totalPrice: 0
        };
    }
    
    acc[item.name].totalQty += item.qty;
    acc[item.name].totalPrice += item.price * item.qty;
    
    return acc;
    }, {});

    console.log(productWiseSummary);
    return(
        <div>
            <h1 className="page-title">{pagetitle}</h1>
            <h5>{name}</h5>
            <input type="text" onChange={(event)=>setName(event.target.value)} value={name} style={{"width": "100px"}} /> <span>: State Update using onChange event and event.target.value</span>
            <hr />
            <button onClick={clickButton}>Click - function clickButton()</button> <span>: Calls the clickButton function when the button is clicked (without parentheses)</span>
            <hr />
            <button onClick={clickButtonFArrow}>Click - const clickButtonFArrow</button> <span>: Calls the arrow function when the button is clicked</span>
            <hr />
            <button onClick={()=>setName("Sonu")}>Click</button> <span>: Updates the name state to "Sonu" using an inline arrow function onClick</span>
            <hr />
            <button onClick={counter}>Counter {count}</button>
            <Counter count={count}></Counter>
            <hr />
            {showcontent && (
                <div>Data True Or False</div>
            )}
            {showcontent ? <div>True</div> : <div>False</div>}
            <hr />
        </div>
    )
}