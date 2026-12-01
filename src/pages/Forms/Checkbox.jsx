export const Checkbox=({pagetitle})=>{
    return(
        <div>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <div style={{"width":"150px"}}>
                <div className="d-flex d-justify-content-start d-align-items-center d-gap-10">
                    <input type="checkbox" id="html" value="HTML" />
                    <label htmlFor="html">HTML</label>
                </div>
                <div className="d-flex d-justify-content-start d-align-items-center d-gap-10">
                    <input type="checkbox" id="css" value="CSS" />
                    <label htmlFor="css">CSS</label>
                </div>
                <div className="d-flex d-justify-content-start d-align-items-center d-gap-10">
                    <input type="checkbox" id="javascript" value="JavaScript" />
                    <label htmlFor="javascript">JavaScript</label>
                </div>
            </div>
            
        </div>
    )
}