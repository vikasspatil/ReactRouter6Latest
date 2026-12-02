import { useState } from "react";

export const InputObjectState = ({pagetitle}) => {

    const [formdataobj, setFormdataobj] = useState({
        name: "",
        lastname: "",
        password: ""
    });
    // सर्व Input साठी एकच Function
    const handleChangeobj = (e) => {
        // 01. Input मधून name आणि value मिळवणे.
        const { name, value } = e.target;
        // 02. Previous State Copy करून संबंधित Input ची Value Update करणे.
        setFormdataobj(prev => ({...prev, [name]: value}));
    }
    return(
        <div className="container">
            <h3>{pagetitle}</h3>
            <pre>
                {`const [formdataobj, setFormdataobj] = useState({
    name: "",
    lastname: "",
    password: ""
});
const handleChangeobj = (e) => {
    // 01. Input मधून name आणि value मिळवणे.
    const { name, value } = e.target;
    // 02. Previous State Copy करून संबंधित Input ची Value Update करणे.
    setFormdataobj(prev => ({...prev, [name]: value}));
}
onChange={handleChangeobj} value={formdataobj.name}`}                
            </pre>
            <div className="row">
                <div className="col-4">
                    <input type="text" name="name" onChange={handleChangeobj} value={formdataobj.name} placeholder="name" />
                </div>
                <div className="col-4">
                    <input type="text" name="lastname" onChange={handleChangeobj} value={formdataobj.lastname} placeholder="lastname" />
                </div>
                <div className="col-4">
                    <input type="text" name="password" onChange={handleChangeobj} value={formdataobj.password} placeholder="password" />
                </div>
            </div>
            <div className="row">
                <div className="col-4">
                    <button>Submit</button>
                    {/* सर्व Input Values रिकाम्या करणे */}
                    <button onClick={()=> setFormdataobj({name:"",lastname:"",password:""})}>Clear</button>
                </div>
                <div className="col-4">
                    {/* State मधील Values Display करणे */}
                    <span>Name: {formdataobj.name}, Lastname: {formdataobj.lastname}, Password: {formdataobj.password}</span>
                </div>
            </div>             
        </div>
    )
}