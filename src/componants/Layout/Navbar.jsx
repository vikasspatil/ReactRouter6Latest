import { NavLink } from "react-router-dom"

export const Navbar =()=>{
    return(
        <nav className="nav-links" aria-label="Main navigation">
            <span className="nav-section-label">Explore</span>
            <NavLink to="/" end className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
            <div className="nav-dropdown">
                <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
                <div className="dropdown-menu">
                    <NavLink to="/about/page1" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Page 1</NavLink>
                    <NavLink to="/about/page2" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Page 2</NavLink>
                </div>
            </div>
            <div className="nav-dropdown">
                <NavLink to="/hooks" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Hooks</NavLink>
                <div className="dropdown-menu">
                    <NavLink to="/hooks/useref" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>useRef</NavLink>
                    <NavLink to="/hooks/usecontext" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Context</NavLink>
                    <NavLink to="/hooks/usestate" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Use State</NavLink>
                </div>
            </div>
            <div className="nav-dropdown">
                <NavLink to="/axios" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Axios</NavLink>
                <div className="dropdown-menu">
                    <NavLink to="/axios/getusers" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Get Users</NavLink>
                    <NavLink to="/axios/createusers" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Create Users</NavLink>
                    <NavLink to="/axios/updateusers" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Update Users</NavLink>
                </div>
            </div>
            <NavLink to="/reduxthunk" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Redux Thunk</NavLink>
            <div className="nav-dropdown">
                <NavLink to="/formelements" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Form Elements</NavLink>
                <div className="dropdown-menu">
                    <NavLink to="/formelements/textinput" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Text Input</NavLink>
                    <NavLink to="/formelements/radio" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Radio</NavLink>
                    <NavLink to="/formelements/checkbox" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Checkbox</NavLink>
                    <NavLink to="/formelements/textarea" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Textarea</NavLink>
                    <NavLink to="/formelements/selectdropdown" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Select Dropdown</NavLink>
                    <NavLink to="/formelements/fileupload" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>File Upload</NavLink>
                    <NavLink to="/formelements/fromvalidation" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Form Validation</NavLink>
                    <NavLink to="/formelements/formsubmit" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Form Submit</NavLink>
                </div>
            </div>
            <div className="nav-dropdown">
                <NavLink to="/information" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Information</NavLink>
                <div className="dropdown-menu">
                    <NavLink to="/information/spreadoperator" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Spread Operator</NavLink>
                    <NavLink to="/information/modulecss" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Module CSS</NavLink>
                    <NavLink to="/information/destructure" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Destructure</NavLink>
                </div>
            </div>            
            <NavLink to="/rnd" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>R & D</NavLink>            
        </nav>
    )
}