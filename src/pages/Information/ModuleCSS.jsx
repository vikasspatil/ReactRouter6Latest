export const ModuleCSS = ({pagetitle}) => {
    return(
        <div>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <p>CSS Modules मध्ये प्रत्येक component ची CSS class unique बनते.</p>
            <pre>{`उदाहरणार्थ:
- Home.module.css → unique class
- About.module.css → unique class
- Contact.module.css → unique class
            `}
            </pre>
            <p><b>Create:</b><br />Home.module.css</p>
            <pre>
                {`.title {
    color: blue;
    font-size: 30px;
    font-weight: bold;
}
.form-control {
    display: block;
    width: 100%;
    padding: 8px 12px;
    font-size: 14px;
    font-family: inherit;
    transition: border-color 0.2s, box-shadow 0.2s;
}`}
            </pre>
            <p>Import CSS Module in <b>Home.jsx</b><br />import styles from './Home.module.css';<br /><br /><b>Use:</b></p>
            <pre>
                {`<h1 className={styles.title}>Welcome to React JS</h1>
<p className={styles.description}>Learning CSS Modules</p>
<button className={styles.btn}>Click Me</button>`}
            </pre>            
            <p><b>Note:</b><br />CSS class मध्ये hyphen (-) असल्यामुळे bracket notation वापरा:<br />कारण JavaScript मध्ये styles.form-control चा अर्थ subtraction असा होतो.</p>
            <pre>
                {`styles["form-control"]  // Correct
styles.form-control     // Incorrect`}
            </pre>
            <pre>
                {`<input type="text" id="name" styles["form-control"] />`}
            </pre>
        </div>
    )
}