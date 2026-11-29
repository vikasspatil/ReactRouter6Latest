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