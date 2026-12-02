import { InputObjectState } from "../../componants/Forms/InputObjectState"
import { InputStaticState } from "../../componants/Forms/InputStaticState"


export const TextInput=({pagetitle})=>{
    
    return(
        <div>
            <h1 className="page-title">{pagetitle}</h1>            
            <hr />
            <InputStaticState pagetitle={"Static States One by One"} />
            <hr />
            <InputObjectState pagetitle={"State from Single Object"} />
        </div>
    )
}