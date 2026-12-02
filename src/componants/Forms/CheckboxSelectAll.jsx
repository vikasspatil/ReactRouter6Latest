import { useState } from "react";
export const CheckboxAll=()=>{
    const skills = [
        "HTML",
        "CSS",
        "JavaScript",
        "jQuery",
        "React JS",
        "Bootstrap",
        "WordPress",
        "TypeScript"
    ];

    const [selectedSkills, setSelectedSkills] = useState([]);

    // Check whether all skills are selected

    // 01. every() मध्ये सर्व Conditions true असतील तरच संपूर्ण Result true येतो.
    //     एक जरी Condition false असेल तर संपूर्ण Result false येतो.

    // 02. एखादा जरी Checkbox Uncheck केला, तर Select All मधील Checkbox सुद्धा Uncheck होतो.

    // 03. selectedSkills.includes("HTML"); हे तपासते की HTML हा selectedSkills Array मध्ये आहे का?
    //     असेल तर true, नसेल तर false.
    const isAllSelected = skills.every(skill =>
        selectedSkills.includes(skill)
    );

    // Select All / Deselect All
    const handleSelectAll = (e) => {
        if (e.target.checked) {
            setSelectedSkills(skills);
        } else {
            setSelectedSkills([]);
        }
    };

    // Individual Checkbox
    // 01. e.target मधून दोन Variables (value आणि checked) घेतले आहेत.
    //     e.target.value = Checkbox ची value मिळवण्यासाठी.
    //     e.target.checked = Checkbox Checked आहे की Unchecked हे तपासण्यासाठी.
    /*const handleSkillChange = (e) => {
        const { value, checked } = e.target;
        if (checked) {
            setSelectedSkills(prev => [...prev, value]);
        } else {
            setSelectedSkills(prev => prev.filter(skill => skill !== value));
        }
    };*/
    // 02. e.target.checked आणि e.target.value यांचा Direct वापर केला आहे.

    // if (Checkbox Checked)
    // 01. समजा Previous State अशी आहे: const selectedSkills = ["HTML", "CSS"];
    // 02. आता तुम्ही JavaScript Checkbox Select केला.
    //     Result: ["HTML", "CSS", "JavaScript"];

    // else (Checkbox Unchecked)
    // 01. समजा Previous State अशी आहे: const selectedSkills = ["HTML", "CSS", "JavaScript"];
    // 02. आता तुम्ही JavaScript Checkbox Uncheck केला.
    //     Result: ["HTML", "CSS"];
    const handleSkillChange = (e) => {
        if (e.target.checked) {
            setSelectedSkills(prev => [...prev, e.target.value]);
            // const prev = ["HTML", "CSS"];
            // const newSkills = [...prev, "JavaScript"];
            // Result = ["HTML", "CSS", "JavaScript"];
        } else {
            setSelectedSkills(prev => prev.filter(skill => skill !== e.target.value));
            //01. prev म्हणजे React कडून मिळणारी Previous State Value.
            //02. filter() वापरून Unchecked Skill वगळला जातो.
            //03. skill !== e.target.value म्हणजे Unchecked Skill सोडून बाकीचे Skills ठेवणे.
            //04. नवीन Array तयार करून State Update केली जाते.
        }
    };    

    return(
        <>
            <div className="d-flex d-justify-content-start d-align-items-center d-gap-10">                
                <input type="checkbox" id="selectAll" checked={isAllSelected} onChange={handleSelectAll}/>
                <label htmlFor="selectAll">Select All</label>
            </div>
            <hr />
            {skills.map((skill, index) => (
                <div key={index}>
                    <div className="d-flex d-justify-content-start d-align-items-center d-gap-10">
                        <input
                            type="checkbox"
                            id={skill}
                            value={skill}
                            checked={selectedSkills.includes(skill)}
                            // 01. includes() तपासते की सध्याचा Skill selectedSkills Array मध्ये आहे का?
                            // 02. असेल तर true (Checkbox Checked), नसेल तर false (Checkbox Unchecked).
                            onChange={handleSkillChange}
                        />
                        <label htmlFor={skill}>{skill}</label>
                    </div>                    
                </div>
            ))}

            <hr />

            <h3>Selected Skills:</h3>

            <p>{selectedSkills.join(", ") || "No Skills Selected"}</p>
        </>
    )
}