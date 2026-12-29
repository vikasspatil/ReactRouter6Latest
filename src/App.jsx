import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { useEffect } from "react";
/*import Prism from "prismjs";
import "prismjs/themes/prism-tomorrow.css";
import "prismjs/components/prism-javascript";*/
//Its default export component without using {}.
import Home from './pages/Home';
import ErrorPage from './pages/ErrorPage';
import { About } from './pages/About';
import { Page1 } from './pages/Page1';
import { Page2 } from "./pages/Page2";
import { Hooks } from './pages/Hooks';
import { UseRef } from './hooks/useref/UseRef';
import { RnD } from './pages/RnD';
import { AppLayout } from './componants/Layout/AppLayout';
import { ContextProvider } from './hooks/context/ContextProvider';
import UserForm from './hooks/usestate/UserForm';
import { GlobalProvider } from './hooks/context/GlobalProvider';
import { FormElements } from './pages/FormElements';
import { TextInput } from './pages/forms/TextInput';
import { Radio } from './pages/forms/Radio';
import { Checkbox } from './pages/forms/Checkbox';
import { Textarea } from './pages/forms/Textarea';
import { SelectDropdown } from './pages/forms/SelectDropdown';
import { FileUpload } from './pages/forms/FileUpload';
import { FormValidation } from './pages/forms/FormValidation';
import { FormSubmit } from './pages/forms/FormSubmit';
import { Information } from './pages/Information';
import { SpreadOperator } from './pages/help/SpreadOperator';
import { Axios } from './pages/axiospages/Axios';
import { GetUsers } from './pages/axiospages/GetUsers';
import { CreateUsers } from './pages/axiospages/CreateUser';
import { UpdateUsers } from './pages/axiospages/UpdateUser';
import { ModuleCSS } from './pages/help/ModuleCSS';
import { Destructure } from './pages/help/Destructure';
import { StarRating } from './pages/help/StarRating';
import { UserList } from './reduxtoolkit/basicExample/UserList';
import { ManageUsersAllTypesStates } from './reduxtoolkit/manageUsers/ManageUsersAllTypesStatesUI';
import { Products } from './reduxtoolkit/productsExample/Products';
import { JsonStringifyParse } from './pages/help/JsonStringifyParse';
import { Cart } from './reduxtoolkit/productsExample/Cart';
import { ReduceMethodTotalItemSubTotalLogic } from './pages/help/ReduceMethodTotalItemSubTotalLogic';
import { FindFindIndexIndexOfFilterSomeReduceInclude } from './pages/help/FindFindIndexIndexOfFilterSomeReduceInclude';
import { AppLayoutOutlet } from './pages/help/ApplayoutOutlet';
import { Reduxtoolkit } from './pages/help/Reduxtoolkit';

function App() {
  /*const router = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      errorElement: <ErrorPage />,
      children: [
        {index: true, element: <Home pagetitle={'Home'} />},
        {path: "about", element: <About pagetitle={'About'} />},
        {path: "useref", element: <UseRef pagetitle={'User Ref'} />},
        {path: "usecontext", element: <UseContext pagetitle={'Use Context'} />}
      ]
    }
    
  ]);*/
  const router = createBrowserRouter ([
    {
      path:'/',
      element: <AppLayout />,
      errorElement: <ErrorPage pagetitle={"Error Page"} />,
      children: [
        {index: true, element: <Home pagetitle={"Home"} />},
        {path: "about", element: <About pagetitle={"About"} />,
          // Ase asel tar page about page madhe page1 ani page2 open hotil.
          /*children: [
            {
              path: "page1",
              element: <Page1 pagetitle="Page 1" />
            },
            {
              path: "page2",
              element: <Page2 pagetitle="Page 2" />
            }
          ]*/
        },
        // jar about chi subpages seprate open karaychi asel tar about page madhe outlet comment karun thevaycha.
        // Ani path children chya baher kadhun asa root var anaycha. Navbar madhe kahi change nahi karaycha.
        // About page madhe outlet comment karun thevaycha. Navbar madhe about dropdown madhe page1 ani page2 link add karayche.
        {path: "about/page1", element: <Page1 pagetitle={"Page 1"} />},
        {path: "about/page2", element: <Page2 pagetitle={"Page 2"} />},
        {path: "hooks", element: <Hooks pagetitle={"Hooks"} />},
        {path: "hooks/useref", element: <UseRef pagetitle={"User Ref"} />},
        {path: "hooks/usecontext", element: <ContextProvider pagetitle={"Use Context"} />},
        {path: "hooks/usestate", element: <UserForm pagetitle={"Use State"} />},        
        {path: "axios", element: <Axios pagetitle={"Axios"} />},
        {path: "axios/getusers", element: <GetUsers pagetitle={"Get Users"} />},
        {path: "axios/createusers", element: <CreateUsers pagetitle={"Create Users"} />},
        {path: "axios/updateusers", element: <UpdateUsers pagetitle={"Update Users"} />},
        {path: "reduxtoolkit", element: <UserList pagetitle={"Redux Toolkit"} />},
        {path: "reduxtoolkit/products", element: <Products pagetitle={"Products"} />},
        {path: "reduxtoolkit/manageusers", element: <ManageUsersAllTypesStates pagetitle={"Manage Users All Types or States"} />},
        {path: "reduxtoolkit/cart", element: <Cart pagetitle={"Cart Items"} />},
        {path: "formelements", element: <FormElements pagetitle={"Form Element"} />},
        {path: "formelements/textinput", element: <TextInput pagetitle={"Text Input"} />},
        {path: "formelements/radio", element: <Radio pagetitle={"Radio"} />},
        {path: "formelements/checkbox", element: <Checkbox pagetitle={"Checkbox"} />},
        {path: "formelements/textarea", element: <Textarea pagetitle={"Textarea"} />},
        {path: "formelements/selectdropdown", element: <SelectDropdown pagetitle={"Select Dropdown"} />},
        {path: "formelements/fileupload", element: <FileUpload pagetitle={"File Upload"} />},
        {path: "formelements/fromvalidation", element: <FormValidation pagetitle={"Form Validation"} />},
        {path: "formelements/formsubmit", element: <FormSubmit pagetitle={"Form Submit"} />},
        {path: "help", element: <Information pagetitle={"Help"} />},
        {path: "help/spreadoperator", element: <SpreadOperator pagetitle={"Spread Operator"} />},
        {path: "help/modulecss", element: <ModuleCSS pagetitle={"Module CSS"} />},
        {path: "help/destructure", element: <Destructure pagetitle={"Destructure"} />},
        {path: "help/starrating", element: <StarRating pagetitle={"Logic of Star Rating"} />},
        {path: "help/jsonstringifyparse", element: <JsonStringifyParse pagetitle={"Json Stringify and Parse"} />},
        {path: "help/findFindIndexIndexOfFilterSomeReduceInclude", element: <FindFindIndexIndexOfFilterSomeReduceInclude pagetitle={"Find FindIndex IndexOf Filter Some Reduce Include"} />},
        {path: "help/javaScriptReduceMethod", element: <ReduceMethodTotalItemSubTotalLogic pagetitle={"JavaScript Reduce Method"} />},
        {path: "help/applayoutOutlet", element: <AppLayoutOutlet pagetitle={"Applayout Outlet"} />},
        {path: "help/reduxtoolkit", element: <Reduxtoolkit pagetitle={"Redux Toolkit"} /> },
        {path: "rnd", element: <RnD pagetitle={"R & D"} />},
      ]
    }
  ]);
  /*const router = createBrowserRouter(
    createRoutesFromElements(
      <Route>
        <Route path='/' element={<Home pageprops={'Information'} />} errorElement={<ErrorPage />} />
        <Route path='/about' element={<About pageprops={'Information'} />} errorElement={<ErrorPage />} />
      </Route>
    )
  );*/
  /*useEffect(()=>{
    Prism.highlightAll();
  },[])*/
  return (
    // <FnContextProvider>
    //   <RouterProvider router={router} />
    // </FnContextProvider>
    <GlobalProvider>
      <RouterProvider router={router} />
    </GlobalProvider>
    
  )
}

export default App
