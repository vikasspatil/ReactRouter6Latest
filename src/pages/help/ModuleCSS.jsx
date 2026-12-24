export const ModuleCSS = ({pagetitle}) => {
    return(
        <div className="contaner">
            <div className="row">
                <div className="col-12">
                    <h1 className="page-title">{pagetitle}</h1>
                    <hr />
                    <p>CSS Modules मध्ये प्रत्येक component ची CSS class unique बनते.</p>
                    <pre><code>{`उदाहरणार्थ:
- Home.module.css → unique class
- About.module.css → unique class
- Contact.module.css → unique class`}</code></pre>
                    <p><b>Create:</b><br />Home.module.css</p>
                    <p>import cssclass from './Home.module.css';</p>
                </div>
            </div>
            <div className="row">
                <div className="col-6">
                    <p><b>Use CSS Class Without Hypen:</b> {`className={cssclass.pagetitle}`}</p>
                    <pre><code>{`.pagetitle {color: blue; font-size: 30px; font-weight: bold;}
.pagedescription {display: block; width: 100%; padding: 8px 12px;}
.pagebtn {display: block; width: 100%; padding: 8px 12px;}

<h1 className={cssclass.pagetitle}>Welcome to React JS</h1>
<p className={cssclass.pagedescription}>Learning CSS Modules</p>
<button className={cssclass.pagebtn}>Click Me</button>`}</code></pre>
                </div>
                <div className="col-6">
                    <p><b>Use CSS Class With Hypen:</b> {`className={cssclass[page-title]}`}</p>                    
                    <pre><code>{`.page-title {color: blue; font-size: 30px; font-weight: bold;}
.page-description {display: block; width: 100%; padding: 8px 12px;}
.page-btn {display: block; width: 100%; padding: 8px 12px;}

<h1 className={cssclass[page-title]}>Welcome to React JS</h1>
<p className={cssclass[page-description]}>Learning CSS Modules</p>
<button className={cssclass[page-btn]}>Click Me</button>`}</code></pre>
                    <p><b>Note:</b><br />CSS class मध्ये hyphen (-) असल्यामुळे bracket [ ] notation वापर kartat:<br />कारण JavaScript मध्ये <b>.page-title</b> hypen चा अर्थ subtraction असा होतो.</p>
                </div>
            </div>
        </div>
    )
}