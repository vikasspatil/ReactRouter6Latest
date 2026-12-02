import { useState } from "react"

export const SelectDropdown=({pagetitle})=>{
    const [city, setCity] = useState("pune")
    return(
        <div>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <div className="container">
                <pre>
{`// Select Dropdown ची Default Value "sangli" ठेवली आहे.

// defaultValue="sangli"
// सुरुवातीला Sangli हा Option Selected राहील.

// onChange()
// Dropdown मधील Option बदलल्यावर Function Execute होईल.

// event.target.value
// Selected Option ची Value मिळवणे.

// setCity()
// Selected City ची Value React State मध्ये Update करणे.

// {city}
// सध्या Selected असलेले City Display करणे.
`}                    
                </pre>
                <div className="row">
                    <div className="col-4">
                        <select defaultValue={"sangli"} onChange={(event) => setCity(event.target.value)}>
                            <option value="mumbai">Mumbai</option>
                            <option value="pune">Pune</option>
                            <option value="sangli">Sangli</option>
                            <option value="kolhapur">Kolhapur</option>
                        </select>
                        <br />
                        <span>Selected City: {city}</span>
                    </div>
                </div>
            </div>
        </div>
    )
}