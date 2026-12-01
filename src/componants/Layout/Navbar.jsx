import { NavLink } from "react-router-dom"

export const Navbar =()=>{
    return(
        <nav className="nav-links" aria-label="Main navigation">
            <span className="nav-section-label">Explore</span>
            <NavLink to="/" end className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
            <div className="nav-dropdown">
                <NavLink to="/about" className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
                <div className="dropdown-menu">
                    <NavLink to="/about/page1" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>
                        Page 1
                    </NavLink>

                    <NavLink to="/about/page2" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>
                        Page 2
                    </NavLink>
                </div>
            </div>
            <NavLink to="/useref" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>useRef</NavLink>
            <NavLink to="/usecontext" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Context</NavLink>
            <NavLink to="/usestate" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Use State</NavLink>
            <NavLink to="/rnd" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>R & D</NavLink>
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
                </div>
            </div>            
        </nav>
    )
}