import { useEffect, useRef, useState, useContext } from "react";
import { useSelector } from "react-redux";
import { UserContext } from "../../hooks/context/UserContext";
import { ThemeContext } from "../../hooks/context/ThemeContext";
import { Link } from "react-router-dom";

export const Header = () => {
    const {user} = useContext(UserContext);
    const {theme, setTheme} = useContext(ThemeContext);
    const [profileOpen, setProfileOpen] = useState(false);
    const profileRef = useRef(null);
    // const cartCount = useSelector((state) =>
    //     state.cart.items.reduce((total, item) => total + item.quantity, 0)
    // );
    // Store मधून UserList cha Data घेण्यासाठी
    const selector = useSelector((state) => state.cart.value);
    const selectorProductItem = useSelector((state) => state.productItem.items.length);
    console.log(selector + " : " + selectorProductItem);
    useEffect(() => {
        const closeProfile = (event) => {
            if (profileRef.current && !profileRef.current.contains(event.target)) {
                setProfileOpen(false);
            }
        };
        const closeOnEscape = (event) => {
            if (event.key === "Escape") {
                setProfileOpen(false);
            }
        };

        document.addEventListener("mousedown", closeProfile);
        document.addEventListener("keydown", closeOnEscape);
        return () => {
            document.removeEventListener("mousedown", closeProfile);
            document.removeEventListener("keydown", closeOnEscape);
        };
    }, []);
    // Context मधून User che Name घेण्यासाठी
    const initials = user.name
        .split(" ")
        .filter(Boolean)
        .slice(0, 2)
        .map((namePart) => namePart[0])
        .join("");

    const fnSetTheme = () => {
        const newTheme = theme === "light" ? "dark" : "light";
        setTheme(newTheme);
        localStorage.setItem("thememode", newTheme);
    }

    useEffect(() => {
        const savedTheme = localStorage.getItem("thememode");
        if(savedTheme) {
            setTheme(savedTheme);
        }
    }, []);

    return (
        <header className="site-header">
            <div className="sidebar-brand">
                <span className="brand-mark" aria-hidden="true">R</span>
                <span className="brand-copy">
                    <span className="brand-title">{user.name}</span>
                    <span className="brand-caption">Learning workspace</span>                    
                </span>
            </div>
            <div className="header-actions">
                <Link to={"/reduxtoolkit/cart"} className="header-icon-button cart-button link"
                    // aria-label={`Shopping cart with ${cartCount} items`}
                >
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M3 4h2l2.2 10.1a2 2 0 0 0 2 1.6h7.9a2 2 0 0 0 1.9-1.4L21 8H6.2" />
                        <circle cx="9.5" cy="19" r="1.25" />
                        <circle cx="17.5" cy="19" r="1.25" />
                    </svg>
                    {/* {cartCount > 0 && (
                        <span className="cart-badge" aria-hidden="true">
                            {cartCount > 9 ? "9+" : cartCount}
                        </span>
                    )} */}
                    {/* {selector > 0 && (
                        <span className="cart-badge" aria-hidden="true">
                            {selector > 9 ? "9+" : selector}
                        </span>
                    )} */}
                    {selectorProductItem > 0 && (
                        <span className="cart-badge" aria-hidden="true">
                            {selectorProductItem > 9 ? "9+" : selectorProductItem}
                        </span>
                    )}
                </Link>
                <div className="profile-menu" ref={profileRef}>
                    <button
                        className="header-icon-button profile-button"
                        type="button"
                        aria-haspopup="menu"
                        aria-expanded={profileOpen}
                        aria-label="Open user profile menu"
                        onClick={() => setProfileOpen((open) => !open)}
                    >
                        <span className="profile-initials" aria-hidden="true">{initials}</span>
                    </button>
                    {profileOpen && (
                        <div className="profile-dropdown" role="menu">
                            <div className="profile-summary">
                                <strong>{user.name}</strong>
                                <span>{user.email}</span>
                            </div>
                            <button
                                type="button"
                                role="menuitem"
                                className="profile-menu-item"
                                onClick={() => fnSetTheme()}
                            >
                                Switch to {theme === "light" ? "dark" : "light"} theme
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    )
}