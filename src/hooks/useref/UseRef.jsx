import { useEffect, useRef } from "react";

export const UseRef = ({ pagetitle }) => {
  const inputFocusRef = useRef(null);
  const inputRef = useRef(null);
  const divRef = useRef(null);
  const toggleRef = useRef(null);
  //Form Data
  const nameRef = useRef(null);
  const emailRef = useRef(null);
  const mobileRef = useRef(null);

  /*const inputFocusHandler = () => {
    inputFocusRef.current.focus;
  }*/

  useEffect(() => {
    inputFocusRef.current.focus();
  }, []);

  const inputHandler = () => {
    console.log(inputRef);
    inputRef.current.focus();
    inputRef.current.className = "form-control border-primary";
    inputRef.current.placeholder = "Enter Name";
  }

  const divHandler = () => {
    console.log(divRef);    
    divRef.current.style = "border: 1px solid #ff0000; padding: 5px";    
  }

  // hi methode recomanded nahi ahe. karan yatun saral dome manuplate karat ahot. instead dome manuplate sathi useRef instead state use karayche.
  const toggleHandler = () => {
    if(toggleRef.current.style.display === "none") {
      toggleRef.current.style.display = "block"
    }
    else {
      toggleRef.current.style.display = "none"
    }
  }

  const submitHandler = (e) => {
    e.preventDefault();
    const formData = {
        name: nameRef.current.value,
        email: emailRef.current.value,
        mobile: mobileRef.current.value
    };
    console.log(formData);
    const {name, email, mobile } = formData;
    console.log(name, email, mobile);
    // Server ला Submit करू शकतो
    // fetch() / axios वापरून
  };
  return (
    <>
      <h1 className="page-title">{pagetitle}</h1>
      <hr />
      <div className="container">
        <div className="row">
          <div className="col-6">
            <label>inputFocusRef {`(Focus add when useEffect run)`}</label>
            <input type="text" ref={inputFocusRef} placeholder="Name" />
          </div>
          <div className="col-6">
            <label>inputRef {`(Focus and inline style add when click on button)`}</label>
            <div className="d-flex">
              <input type="text" ref={inputRef} placeholder="Surnname" />
              <button type="button" onClick={() => inputHandler()}>Click</button>
            </div>            
          </div>
        </div>
        <hr />
        <div className="row">
          <div className="col-6">
            <label>divRef {`(Div manuplation click on button)`}</label>
            <div className="d-flex">
              <div ref={divRef}>Content</div>
              <button type="button" onClick={() => divHandler()}>Click</button>
            </div>            
          </div>
          <div className="col-6">
            <label>toggleRef {`(Div show/hide click on button)`}</label>
            <div className="d-flex">
              <div ref={toggleRef}>Toggle Div</div>
              <button type="button" onClick={() => toggleHandler()}>Toggle</button>
            </div>            
          </div>
        </div>
        <hr />
        <div className="row">
          <div className="col-6">
            <label>Form Data {`(Collect all inputs data)`}</label>
            <form onSubmit={submitHandler}>
                <input type="text" ref={nameRef} placeholder="Enter Name"/>
                <br /><br />
                <input type="email" ref={emailRef} placeholder="Enter Email"/>
                <br /><br />
                <input type="text" ref={mobileRef} placeholder="Enter Mobile"/>
                <br /><br />
                <button type="submit">Submit</button>
            </form>
          </div>
        </div>
        <div className="row">
          <div className="col-12">
            <p><b>Output:</b> Object {`name: "Testing", email: "test@test.com", mobile: "5598599130" `}</p>
            <p><b>Note:</b><br />useRef वापरा: साधे Registration Form<br />
            Input Auto Focus करणे: उदाहरणार्थ, Page Open झाल्यावर Input ला Automatically Focus द्यायचा असेल.<br />
            DOM Manipulation: CSS Class Add / Remove करणे किंवा Display Change करणे.<br />
            Input Auto Focus करणे<br /></p>
            <p>React मध्ये सामान्यतः <b>useState</b> वापरून Controlled Forms तयार करणे अधिक सोयीचे असते. मात्र साध्या Form मध्ये useRef हा सुद्धा योग्य पर्याय आहे.</p>            
          </div>
        </div>
        <div className="row">
          <div className="col-6">
            <p><b>Input Example:</b></p>
            <pre><code>{`import { useEffect, useRef } from "react";
const inputRef = useRef(null);
const inputHandler = () => {
    console.log(inputRef);
    inputRef.current.focus();
    inputRef.current.className = "form-control border-primary";
    inputRef.current.placeholder = "Enter Name";
  }
<input type="text" ref={inputRef} placeholder="Surnname" />
<button type="button" onClick={() => inputHandler()}>Click</button>`}</code></pre>
          </div>
          <div className="col-6">
            <p><b>Input Focus on Page Load:</b></p>
            <pre><code>{`const inputFocusRef = useRef(null);
useEffect(() => {
    inputFocusRef.current.focus();
}, []);
<input type="text" ref={inputFocusRef} placeholder="Name" />
`}</code></pre>
          </div>
          <div className="col-6">
            <p><b>Div Example:</b></p>
            <pre><code>{`import { useEffect, useRef } from "react";
const divRef = useRef(null);
const divHandler = () => {
    console.log(divRef);    
    divRef.current.style = "border: 1px solid #ff0000; padding: 5px";    
  }
<div ref={divRef}>Content</div>
<button type="button" onClick={() => divHandler()}>Click</button>`}</code></pre>
          </div>
          <div className="col-6">
            <p><b>Toggle Example:</b></p>
            <pre><code>{`const toggleRef = useRef(null);
const toggleHandler = () => {
    if(toggleRef.current.style.display === "none") {
      toggleRef.current.style.display = "block"
    }
    else {
      toggleRef.current.style.display = "none"
    }
}
<div ref={toggleRef}>Toggle Div</div>
<button type="button" onClick={() => toggleHandler()}>Toggle</button>`}</code></pre>
          </div>
          <div className="col-6">
            <p><b>Form Example:</b></p>
            <pre><code>{`//Form Data
const nameRef = useRef(null);
const emailRef = useRef(null);
const mobileRef = useRef(null);
const submitHandler = (e) => {
    e.preventDefault();
    const formData = {
        name: nameRef.current.value,
        email: emailRef.current.value,
        mobile: mobileRef.current.value
    };
    console.log(formData);
    const {name, email, mobile } = formData;
    console.log(name, email, mobile);
    // Server ला Submit करू शकतो
    // fetch() / axios वापरून
};
<form onSubmit={submitHandler}>
  <input type="text" ref={nameRef} placeholder="Enter Name"/>
  <input type="email" ref={emailRef} placeholder="Enter Email"/>
  <input type="text" ref={mobileRef} placeholder="Enter Mobile"/>
  <button type="submit">Submit</button>
</form>`}</code></pre>
          </div>
        </div>
        
      </div>
    </>    
  );
};
