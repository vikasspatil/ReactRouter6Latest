import { Outlet } from "react-router-dom";
import { Header } from "./Header";
import { Navbar } from "./Navbar";

export const AppLayout = () => {
    return (
        <div className="app-shell">
            <Header />
            <div className="app-body">
                <aside className="nav-sidebar">
                    <Navbar />
                </aside>
                <main className="page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}