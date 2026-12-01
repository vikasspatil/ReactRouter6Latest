import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
//Its default export component without using {}.
import Home from './pages/Home';
import ErrorPage from './pages/ErrorPage';
import { About } from './pages/About';
import { Page1 } from './pages/Page1';
import { Page2 } from "./pages/Page2";
import { UseRef } from './hooks/useref/UseRef';
import { RnD } from './pages/RnD';
import { AppLayout } from './componants/Layout/AppLayout';
import { FnContextProvider } from './hooks/context/ContextProviderPage';
import UserForm from './hooks/usestate/UserForm';
import { GlobalProvider } from './hooks/context/GlobalProvider';
import { FormElements } from './pages/FormElements';
import { TextInput } from './pages/Forms/TextInput';
import { Radio } from './pages/Forms/Radio';
import { Checkbox } from './pages/Forms/Checkbox';
import { Textarea } from './pages/Forms/Textarea';
import { SelectDropdown } from './pages/Forms/SelectDropdown';
import { FileUpload } from './pages/Forms/FileUpload';
import { FormValidation } from './pages/Forms/FormValidation';
import { FormSubmit } from './pages/Forms/FormSubmit';
import { Information } from './pages/Information';
import { SpreadOperator } from './pages/Information/SpreadOperator';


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
        {path: "useref", element: <UseRef pagetitle={"User Ref"} />},
        {path: "usecontext", element: <FnContextProvider pagetitle={"Use Context"} />},
        {path: "useState", element: <UserForm pagetitle={"Use State"} />},
        {path: "rnd", element: <RnD pagetitle={"R & D"} />},
        {path: "formelements", element: <FormElements pagetitle={"Form Element"} />},
        {path: "formelements/textinput", element: <TextInput pagetitle={"Text Input"} />},
        {path: "formelements/radio", element: <Radio pagetitle={"Radio"} />},
        {path: "formelements/checkbox", element: <Checkbox pagetitle={"Checkbox"} />},
        {path: "formelements/textarea", element: <Textarea pagetitle={"Textarea"} />},
        {path: "formelements/selectdropdown", element: <SelectDropdown pagetitle={"Select Dropdown"} />},
        {path: "formelements/fileupload", element: <FileUpload pagetitle={"File Upload"} />},
        {path: "formelements/fromvalidation", element: <FormValidation pagetitle={"Form Validation"} />},
        {path: "formelements/formsubmit", element: <FormSubmit pagetitle={"Form Submit"} />},
        {path:  "information", element: <Information pagetitle={"Information"} />},
        {path: "information/spreadoperator", element: <SpreadOperator pagetitle={"Spread Operator"} />}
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
