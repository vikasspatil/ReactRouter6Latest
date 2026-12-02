export const SpreadOperator=({pagetitle})=>{
    return(
        <div>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <div>
                <b>01. Spread Operator</b>
                <p>सोप्या भाषेत: एका Array मधील सर्व Values दुसऱ्या Array मध्ये Copy करण्यासाठी Spread Operator वापरतात.</p>

                <b>Example:</b>
                <pre>
                    {`const skills = ["HTML", "CSS", "JavaScript"];
const newSkills = [...skills, "React JS"];
console.log(newSkills);`}
                </pre>

                <b>Output:</b>
                <pre>
                    {`["HTML", "CSS", "JavaScript", "React JS"]`}
                </pre>

                <hr />

                <b>02. Spread Operator शिवाय</b>
                <p><b>Example:</b></p>
                <pre>
                    {`const skills = ["HTML", "CSS"];
const newSkills = [skills, "React JS"];
console.log(newSkills);`}
                </pre>

                <b>Output:</b>
                <p>इथे Nested Array तयार होतो.</p>
                <pre>
                    {`[["HTML", "CSS"], "React JS"]`}
                </pre>

                <hr />

                <b>03. Object मध्ये Spread Operator</b>
                <pre>
                    {`const user = { name: "Ram", age: 25 };
const newUser = { ...user, city: "Mumbai" };
console.log(newUser);`}
                </pre>

                <b>Output:</b>
                <pre>
                    {`{ name: "Ram", age: 25, city: "Mumbai" }`}
                </pre>

                <hr />

                <b>Info:</b>
                <p>
                    React मध्ये Spread Operator महत्त्वाचा आहे, कारण State मधील
                    Array किंवा Object थेट बदलण्याऐवजी नवीन Array किंवा Object
                    तयार करून State Update करता येते.
                </p>
            </div>

            <hr />
        </div>
    )
}