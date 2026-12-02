import { useState } from "react"

export const Radio=({pagetitle})=>{
    const [gender, setGender] = useState("male");
    return(
        <div>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <div className="container">
                <pre>
                    {`// useState() मध्ये Default Gender "male" ठेवले आहे.
// const [gender, setGender] = useState("male");

// onChange() च्या मदतीने Selected Radio Button ची Value मिळवणे.
// event.target.value = Selected Radio ची Value.
// setGender() = Gender State Update करणे.

// checked={gender == "male"}
// Gender "male" असेल तर Male Radio Checked होईल.
<input type="radio" onChange={(event) => setGender(event.target.value)} name="gender" id="mail" value={"male"} checked={gender=="male"} />
<input type="radio" onChange={(event) => setGender(event.target.value)} name="gender" id="female" value={"female"} checked={gender=="female"} />`}
                </pre>
                <div className="row">
                    <div className="col-12">
                        <div style={{"width":"250px"}}>
                            <div className="d-flex d-justify-content-start d-align-items-center d-gap-10">
                                <input type="radio" onChange={(event) => setGender(event.target.value)} name="gender" id="mail" value={"male"} checked={gender=="male"} />
                                <label htmlFor="mail">Male</label>
                            </div>
                            <div className="d-flex d-justify-content-start d-align-items-center d-gap-10">
                                <input type="radio" onChange={(event) => setGender(event.target.value)} name="gender" id="female" value={"female"} checked={gender=="female"} />
                                <label htmlFor="female">Female</label>
                            </div>
                            <br />
                            <span>Selected Gender: {gender.toString()}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}