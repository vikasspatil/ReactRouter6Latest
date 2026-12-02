import { useState } from "react";

export const InputStaticState = ({pagetitle}) => {
    const [name, setName] = useState("");
    const [lastname, setLastname] = useState("");
    const [password, setPassword] = useState("");
    return(
        <div className="container">
            <h3>{pagetitle}</h3>
            <pre>
                {`const [name, setName] = useState("");
const [lastname, setLastname] = useState("");
const [password, setPassword] = useState("");
onChange={(event)=>setName(event.target.value)} value={name}`}                
            </pre>
            <div className="row">
                <div className="col-4">
                    <input type="text" onChange={(event)=>setName(event.target.value)} value={name} placeholder="name" />
                </div>
                <div className="col-4">
                    <input type="text" onChange={(event)=>setLastname(event.target.value)} value={lastname} placeholder="lastname" />
                </div>
                <div className="col-4">
                    <input type="text" onChange={(event)=>setPassword(event.target.value)} value={password} placeholder="password" />
                </div>
            </div>
            <div className="row">
                <div className="col-4">
                    <button>Submit</button>
                    {/* सर्व Input Values रिकाम्या करणे */}
                    <button onClick={()=>{setName(""); setLastname(""); setPassword("")}}>Clear</button>
                </div>
                <div className="col-4">
                    {/* State मधील Values Display करणे */}
                    <span>Name: {name}, Lastname: {lastname}, Password: {password}</span>
                </div>
            </div>             
        </div>
    )
}