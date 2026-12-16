export const Destructure = ({pagetitle}) => {
    return(
        <div>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <p>
                React JS मध्ये मुख्यतः 2 प्रकारचे Destructuring वापरतात:<br />
                1. Array Destructuring<br />
                2. Object Destructuring
            </p>
            <p><b>1. Array Destructuring</b></p>
            <div className="container">
                <div className="row">
                    <div className="col-6">
                        <p>Normal JavaScript:</p>
                        <pre>{`const skills = ["HTML", "CSS", "JavaScript", "React"];

const skill1 = skills[0];
const skill2 = skills[1];
const skill3 = skills[2];

console.log(skill1); // HTML
console.log(skill2); // CSS
console.log(skill3); // JavaScript`}
            </pre>
                    </div>
                    <div className="col-6">
                        <p>Using Destructuring:</p>
                        <pre>{`const skills = ["HTML", "CSS", "JavaScript", "React"];

const [skill1, skill2, skill3, skill4] = skills;

console.log(skill1); // HTML
console.log(skill2); // CSS
console.log(skill3); // JavaScript
console.log(skill4); // React`}
            </pre>
                    </div>
                </div>
            </div>            
            <hr />
            <p><b>2. Object Destructuring</b></p>
            <div className="container">
                <div className="row">
                    <div className="col-6">
                        <p>Normal JavaScript:</p>
                        <pre>{`const user = {
    name: "Vikas",
    age: 44,
    city: "Mumbai"
};

const name = user.name;
const age = user.age;
const city = user.city;

console.log(name);
console.log(age);
console.log(city);`}
            </pre>
                    </div>
                    <div className="col-6">
                        <p>Using Destructuring:</p>
                        <pre>{`const user = {
    name: "Vikas",
    age: 44,
    city: "Mumbai"
};

const { name, age, city } = user;

console.log(name);
console.log(age);
console.log(city);`}
            </pre>
                    </div>
                </div>
            </div>

            <hr />
            <p><b>3. React Props मध्ये Object Destructuring</b></p>
            <div className="container">
                <div className="row">
                    <div className="col-6">
                        <p>Method 1: Without Destructuring</p>
                        <pre>{`function User(props) {
    return (
        <div>
            <h2>{props.name}</h2>
            <p>{props.age}</p>
            <p>{props.city}</p>
        </div>
    );
}

// Component Call
<User name="Vikas" age={44} city="Mumbai" />`}
            </pre>
                    </div>
                    <div className="col-6">
                        <p>Method 2: With Destructuring</p>
                        <pre>{`function User({props}) {
    const {name, age, city} = props;
    return (
        <div>
            <h2>{name}</h2>
            <p>{age}</p>
            <p>{city}</p>
        </div>
    );
}

// Component Call
<User name="Vikas" age={44} city="Mumbai" />`}
            </pre>
                    </div>
                </div>
            </div>

            <hr />
            <p><b>4. React State मध्ये Object Destructuring</b></p>
            
            <div className="container">
                <div className="row">
                    <div className="col-6">
                        <p>Method 1: Without Destructuring</p>
                        <pre>{`const [formdataobj, setFormdataobj] = useState({
    name: "",
    lastname: "",
    password: ""
});
return (
    <div>
        <h3>{formdataobj.name}</h3>
        <h3>{formdataobj.lastname}</h3>
        <h3>{formdataobj.password}</h3>
    </div>
);`}
            </pre>
                    </div>
                    <div className="col-6">
                        <p>Method 2: With Destructuring</p>
                        <pre>{`const [formdataobj, setFormdataobj] = useState({
    name: "",
    lastname: "",
    password: ""
});
const { name, lastname, password } = formdataobj;
return (
    <div>
        <h3>{name}</h3>
        <h3>{lastname}</h3>
        <h3>{password}</h3>
    </div>
);`}
            </pre>
                    </div>
                </div>
            </div>
        </div>
    )
}