export const AppLayoutOutlet = ({pagetitle}) => {
    return(
        <>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            

<div className="container">
    <div className="row">

        <div className="col-12">
            <h2>AppLayout and Outlet Details</h2>
            <p>
                AppLayout म्हणजे सर्व Pages साठी Common Layout.
                Outlet म्हणजे त्या Layout मध्ये वेगवेगळे Pages दाखवण्याची जागा.
            </p>
        </div>
        <div className="col-6">
            <h3>1. AppLayout Component</h3>
            <p>Header, Navbar आणि Footer सर्व Pages साठी एकसारखे ठेवणे.</p>

            <pre><code>{`import { Outlet } from "react-router-dom";

function AppLayout() {
    return (
        <>
            <h2>My Website</h2>

            <nav>
                Home | About | Contact
            </nav>

            <main>
                <Outlet />
            </main>

            <footer>
                Copyright 2026
            </footer>
        </>
    );
}

export default AppLayout;`}</code></pre>

            <p>
                Message: Header, Navbar आणि Footer कायम दिसतात.
                फक्त Outlet मधील Page बदलतो.
            </p>
        </div>

        <div className="col-6">
            <h3>2. createBrowserRouter()</h3>
            <p>कोणत्या URL वर कोणता Page दाखवायचा हे ठरवण्यासाठी.</p>

            <pre><code>{`import { createBrowserRouter } from "react-router-dom";

const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        errorElement: <ErrorPage />,
        children: [
            {
                index: true,
                element: <Home />
            },
            {
                path: "about",
                element: <About />
            },
            {
                path: "contact",
                element: <Contact />
            }
        ]
    }
]);`}</code></pre>

            <p>
                Message: AppLayout हा Parent Route आहे.
                Home, About आणि Contact हे Child Routes आहेत.
                URL नुसार संबंधित Page Outlet मध्ये दिसतो.
            </p>
        </div>

        <div className="col-6">
            <h3>3. RouterProvider</h3>
            <p>तयार केलेला Router Application ला जोडण्यासाठी.</p>

            <pre><code>{`import { RouterProvider } from "react-router-dom";

function App() {
    return (
        <RouterProvider router={router} />
    );
}

export default App;`}</code></pre>

            <p>
                Message: RouterProvider मुळे आपल्या Application मध्ये
                Routing सुरू होते.
            </p>
        </div>

        <div className="col-6">
            <h3>4. Child Components</h3>
            <p>प्रत्येक URL साठी वेगळे Page Components तयार करणे.</p>

            <pre><code>{`function Home() {
    return <h2>Home Page</h2>;
}

function About() {
    return <h2>About Page</h2>;
}

function Contact() {
    return <h2>Contact Page</h2>;
}`}</code></pre>

            <p>
                Message: प्रत्येक Component चे Content वेगळे असते.
                URL बदलल्यावर संबंधित Component Outlet मध्ये दिसतो.
            </p>
        </div>

        <div className="col-12">
            <h3>5. URL Example</h3>

            <pre><code>{`/          = Home Page
/about     = About Page
/contact   = Contact Page`}</code></pre>

            <p>
                Message: तिन्ही Pages मध्ये AppLayout सारखाच राहतो.
                फक्त Outlet मधील Content बदलते.
            </p>
        </div>


<div className="col-6">
    <h3>6. Nested Router Example</h3>
    <p>
        एका Layout च्या आत दुसरा Layout तयार करणे म्हणजे Nested Layout.
        प्रत्येक Layout मध्ये स्वतःचा Outlet असतो.
    </p>

    <pre><code>{`// AppLayout.jsx

function AppLayout() {
    return (
        <>
            <h2>Website Header</h2>
            <Outlet />
            <h2>Website Footer</h2>
        </>
    );
}

// AdminLayout.jsx

function AdminLayout() {
    return (
        <>
            <h3>Admin Sidebar</h3>
            <Outlet />
        </>
    );
}`}</code></pre>

    <p>
        Message: AppLayout च्या Outlet मध्ये AdminLayout दिसतो.
        AdminLayout च्या Outlet मध्ये Dashboard किंवा Users Page दिसतो.
    </p>
</div>

<div className="col-6">
    <h3>7. Nested createBrowserRouter()</h3>
    <p>Parent Route च्या children मध्ये दुसरा Layout आणि त्याचे Pages Define करणे.</p>

    <pre><code>{`const router = createBrowserRouter([
    {
        path: "/",
        element: <AppLayout />,
        children: [
            {
                path: "admin",
                element: <AdminLayout />,
                children: [
                    {
                        index: true,
                        element: <Dashboard />
                    },
                    {
                        path: "users",
                        element: <Users />
                    }
                ]
            }
        ]
    }
]);`}</code></pre>

    <p>
        Message: /admin वर Dashboard आणि /admin/users वर Users Page दिसेल.
        दोन्ही Pages मध्ये AppLayout आणि AdminLayout Common राहतील.
    </p>
</div>


        <div className="col-12">
            <h3>Quick Revision - महत्त्वाच्या Notes</h3>
            <ul>
                <li>AppLayout म्हणजे Common Layout.</li>
                <li>Outlet म्हणजे Child Page दाखवण्याची जागा.</li>
                <li>createBrowserRouter() मध्ये Routes Define करतात.</li>
                <li>children मध्ये Child Routes लिहितात.</li>
                <li>index: true म्हणजे Default Home Page.</li>
                <li>RouterProvider Router ला Application सोबत जोडतो.</li>
                <li>errorElement चा उपयोग Error Page दाखवण्यासाठी होतो.</li>
            </ul>
        </div>

    </div>
</div>


        </>        
    )
}