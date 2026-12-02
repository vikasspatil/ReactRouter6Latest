import { useState } from "react"
import { CheckboxAll } from "../../componants/Forms/CheckboxSelectAll";

export const Checkbox=({pagetitle})=>{
    const[skills, setSkills] = useState([]);
    const handleSkills=(event)=>{
        //console.log(event.target.value, event.target.checked);
        if(event.target.checked){
            setSkills([...skills, event.target.value]);
        }
        else{
            setSkills([...skills.filter((item) => item != event.target.value)]);
        }
    }
    return(
        <div>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <div className="d-flex d-justify-content-start d-gap-50">
                <div>
                    <h3>Simple Example</h3>
                    <div style={{"width":"150px"}}>
                        <div className="d-flex d-justify-content-start d-align-items-center d-gap-10">
                            <input type="checkbox" id="html" value="HTML" onChange={handleSkills} />
                            <label htmlFor="html">HTML</label>
                        </div>
                        <div className="d-flex d-justify-content-start d-align-items-center d-gap-10">
                            <input type="checkbox" id="css" value="CSS" onChange={handleSkills} />
                            <label htmlFor="css">CSS</label>
                        </div>
                        <div className="d-flex d-justify-content-start d-align-items-center d-gap-10">
                            <input type="checkbox" id="javascript" value="JavaScript" onChange={handleSkills} />
                            <label htmlFor="javascript">JavaScript</label>
                        </div>
                        <br />
                        <span>{skills.toString()}</span>
                    </div>
                </div>
                <div>
                    <div style={{"width":"250px"}}>
                        <h3>Select All Example</h3>
                        <CheckboxAll />
                    </div>
                </div>                
            </div>
            
        </div>
    )
}