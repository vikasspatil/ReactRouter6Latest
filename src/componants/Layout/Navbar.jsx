import { useState } from "react";
import { NavLink } from "react-router-dom"

export const Navbar =()=>{
    const [openMenu, setOpenMenu] = useState(null);
    const toggleMenu = (menu) => {
        setOpenMenu((currentMenu) => currentMenu === menu ? null : menu);
    };

    return(
        <nav className="nav-links" aria-label="Main navigation">
            <span className="nav-section-label">Explore</span>
            <NavLink to="/" end className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Home</NavLink>
            <div className={`nav-dropdown ${openMenu === "about" ? "open" : ""}`}>
                <div className="nav-item-row">
                    <NavLink to="/about" onClick={() => setOpenMenu("about")} className={({ isActive }) => isActive ? "nav-link active" : "nav-link"}>About</NavLink>
                    <button type="button" className="nav-expand-button" aria-label="Toggle About submenu" aria-expanded={openMenu === "about"} onClick={() => toggleMenu("about")}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                </div>
                {openMenu === "about" && <div className="dropdown-menu">
                    <NavLink to="/about/page1" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Page 1</NavLink>
                    <NavLink to="/about/page2" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Page 2</NavLink>
                </div>}
            </div>
            <div className={`nav-dropdown ${openMenu === "hooks" ? "open" : ""}`}>
                <div className="nav-item-row">
                    <NavLink to="/hooks" onClick={() => setOpenMenu("hooks")} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Hooks</NavLink>
                    <button type="button" className="nav-expand-button" aria-label="Toggle Hooks submenu" aria-expanded={openMenu === "hooks"} onClick={() => toggleMenu("hooks")}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                </div>
                {openMenu === "hooks" && <div className="dropdown-menu">
                    <NavLink to="/hooks/useref" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>useRef</NavLink>
                    <NavLink to="/hooks/usecontext" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Context</NavLink>
                    <NavLink to="/hooks/usestate" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Use State</NavLink>
                </div>}
            </div>
            <div className={`nav-dropdown ${openMenu === "axios" ? "open" : ""}`}>
                <div className="nav-item-row">
                    <NavLink to="/axios" onClick={() => setOpenMenu("axios")} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Axios</NavLink>
                    <button type="button" className="nav-expand-button" aria-label="Toggle Axios submenu" aria-expanded={openMenu === "axios"} onClick={() => toggleMenu("axios")}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                </div>
                {openMenu === "axios" && <div className="dropdown-menu">
                    <NavLink to="/axios/getusers" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Get Users</NavLink>
                    <NavLink to="/axios/createusers" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Create Users</NavLink>
                    <NavLink to="/axios/updateusers" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Update Users</NavLink>
                </div>}
            </div>
            <div className={`nav-dropdown ${openMenu === "reduxtoolkit" ? "open" : ""}`}>                
                <div className="nav-item-row">
                    <NavLink to="/reduxtoolkit" onClick={() => setOpenMenu("reduxtoolkit")} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Redux Toolkit</NavLink>
                    <button type="button" className="nav-expand-button" aria-label="Toggle Form Elements submenu" aria-expanded={openMenu === "reduxtoolkit"} onClick={() => toggleMenu("reduxtoolkit")}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                </div>
                {openMenu === "reduxtoolkit" && <div className="dropdown-menu">
                    <NavLink to="/reduxtoolkit/products" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Products</NavLink>
                    <NavLink to="/reduxtoolkit/manageusers" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Manage Users</NavLink>
                    <NavLink to="/reduxtoolkit/cart" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Cart Items</NavLink>
                </div>}
            </div>
            
            <div className={`nav-dropdown ${openMenu === "forms" ? "open" : ""}`}>
                <div className="nav-item-row">
                    <NavLink to="/formelements" onClick={() => setOpenMenu("forms")} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Form Elements</NavLink>
                    <button type="button" className="nav-expand-button" aria-label="Toggle Form Elements submenu" aria-expanded={openMenu === "forms"} onClick={() => toggleMenu("forms")}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                </div>
                {openMenu === "forms" && <div className="dropdown-menu">
                    <NavLink to="/formelements/textinput" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Text Input</NavLink>
                    <NavLink to="/formelements/radio" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Radio</NavLink>
                    <NavLink to="/formelements/checkbox" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Checkbox</NavLink>
                    <NavLink to="/formelements/textarea" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Textarea</NavLink>
                    <NavLink to="/formelements/selectdropdown" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Select Dropdown</NavLink>
                    <NavLink to="/formelements/fileupload" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>File Upload</NavLink>
                    <NavLink to="/formelements/fromvalidation" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Form Validation</NavLink>
                    <NavLink to="/formelements/formsubmit" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Form Submit</NavLink>
                </div>}
            </div>
            <div className={`nav-dropdown ${openMenu === "help" ? "open" : ""}`}>
                <div className="nav-item-row">
                    <NavLink to="/help" onClick={() => setOpenMenu("help")} className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>Help</NavLink>
                    <button type="button" className="nav-expand-button" aria-label="Toggle help submenu" aria-expanded={openMenu === "help"} onClick={() => toggleMenu("help")}>
                        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
                    </button>
                </div>
                {openMenu === "help" && <div className="dropdown-menu">
                    <NavLink to="/help/spreadoperator" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Spread Operator</NavLink>
                    <NavLink to="/help/modulecss" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Module CSS</NavLink>
                    <NavLink to="/help/destructure" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Destructure</NavLink>
                    <NavLink to="/help/starrating" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Star Rating</NavLink>
                    <NavLink to="/help/jsonstringifyparse" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>JSON Stringify and Parse</NavLink>
                    <NavLink to="/help/findFindIndexIndexOfFilterSomeReduceInclude" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Find FindIndex IndexOf Filter Some Reduce Include</NavLink>
                    <NavLink to="/help/javaScriptReduceMethod" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Reduce Method TotalItem SubTotal Logic</NavLink>
                    <NavLink to="/help/applayoutOutlet" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Applayout Outlet</NavLink>
                    <NavLink to="/help/reduxtoolkit" className={({isActive}) => isActive ? "dropdown-link active" : "dropdown-link"}>Redux Toolkit</NavLink>
                </div>}
            </div>            
            <NavLink to="/rnd" className={({isActive}) => isActive ? "nav-link active" : "nav-link"}>R & D</NavLink>            
        </nav>
    )
}