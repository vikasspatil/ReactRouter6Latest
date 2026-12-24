export const JsonStringifyParse = ({pagetitle}) => {
    return(
        <>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            

<div className="container">

    {/* 1. Basic Introduction */}
    <div className="row">
        <div className="col-12">
            <h2>JSON.stringify() आणि JSON.parse()</h2>
            <p>
                JavaScript मध्ये Object आणि JSON String यांच्यामध्ये
                Conversion करण्यासाठी या दोन Methods वापरतात.
                दोन्ही Methods चे काम एकमेकांच्या उलट आहे.
            </p>
        </div>

        <div className="col-6">
            <h3>1. JSON.stringify()</h3>
            <p>JavaScript Object चे JSON String मध्ये रूपांतर करते.</p>
            <pre>{`const user = {
    id: 1,
    name: "Vikas",
    age: 40
};

const result = JSON.stringify(user);

console.log(result);
console.log(typeof result);

// Output:
// {"id":1,"name":"Vikas","age":40}
// string`}</pre>
            <p>
                येथे user हा JavaScript Object आहे.
                JSON.stringify() त्याचे String मध्ये रूपांतर करते.
            </p>
        </div>

        <div className="col-6">
            <h3>2. JSON.parse()</h3>
            <p>JSON String चे JavaScript Object मध्ये रूपांतर करते.</p>
            <pre>{`const user = '{"id":1,"name":"Vikas","age":40}';

const result = JSON.parse(user);

console.log(result.name);
console.log(typeof result);

// Output:
// Vikas
// object`}</pre>
            <p>
                येथे user हा JSON String आहे.
                JSON.parse() त्याचे JavaScript Object मध्ये रूपांतर करते.
            </p>
        </div>
    </div>

    <hr />

    {/* 2. AJAX */}
    <div className="row">
        <div className="col-12">
            <h2>AJAX मध्ये JSON.stringify() आणि JSON.parse()</h2>
            <p>
                AJAX मध्ये Client कडून Server ला Data पाठवताना
                आणि Server कडून Data घेताना JSON Format वापरला जाऊ शकतो.
            </p>
        </div>

        <div className="col-6">
            <h3>1. AJAX POST - Server वर Data पाठवणे</h3>
            <pre>{`const userData = {
    name: "Vikas",
    age: 40
};

$.ajax({
    url: "/api/users",
    type: "POST",
    contentType: "application/json",
    data: JSON.stringify(userData),

    success: function(response) {
        console.log(response);
    }
});`}</pre>
            <p><strong>इथे काय होते?</strong></p>
            <ul>
                <li>userData हा JavaScript Object आहे.</li>
                <li>JSON.stringify() Object चे JSON String मध्ये रूपांतर करते.</li>
                <li>contentType Server ला JSON Data पाठवत आहोत हे सांगते.</li>
                <li>JSON String Server कडे पाठवली जाते.</li>
            </ul>
        </div>

        <div className="col-6">
            <h3>2. AJAX GET - Server वरून Data घेणे</h3>
            <pre>{`$.ajax({
    url: "/api/users",
    type: "GET",
    dataType: "json",

    success: function(response) {
        console.log(response.name);
    }
});`}</pre>
            <p><strong>इथे काय होते?</strong></p>
            <ul>
                <li>Server कडून JSON Data मिळतो.</li>
                <li>dataType: "json" मुळे jQuery आपोआप JSON Parse करते.</li>
                <li>response हा JavaScript Object असतो.</li>
                <li>त्यामुळे response.name वापरता येते.</li>
            </ul>
        </div>
    </div>

    <hr />

    {/* 3. Fetch API */}
    <div className="row">
        <div className="col-12">
            <h2>Fetch API मध्ये JSON.stringify() आणि JSON.parse()</h2>
        </div>

        <div className="col-6">
            <h3>1. Fetch POST - Data पाठवणे</h3>
            <pre>{`const user = {
    name: "Vikas",
    age: 40
};

fetch("/api/users", {
    method: "POST",
    headers: {
        "Content-Type": "application/json"
    },
    body: JSON.stringify(user)
});`}</pre>
            <p>
                येथे JSON.stringify() वापरले आहे.
                कारण Fetch API च्या body मध्ये JSON String पाठवत आहोत.
            </p>
        </div>

        <div className="col-6">
            <h3>2. Fetch GET - Data घेणे</h3>
            <pre>{`fetch("/api/users")
    .then(response => response.json())
    .then(data => {
        console.log(data.name);
    });`}</pre>
            <p>
                response.json() Response Body मधील JSON Data चे
                JavaScript Object मध्ये रूपांतर करते.
                त्यामुळे वेगळे JSON.parse() करण्याची गरज नाही.
            </p>
        </div>
    </div>

    <hr />

    {/* 4. LocalStorage */}
    <div className="row">
        <div className="col-12">
            <h2>LocalStorage मध्ये JSON.stringify() आणि JSON.parse()</h2>
            <p>
                LocalStorage मध्ये Data नेहमी String स्वरूपात Save होतो.
                त्यामुळे Object किंवा Array Save करताना JSON.stringify()
                आणि Data परत मिळवताना JSON.parse() वापरतो.
            </p>
        </div>

        <div className="col-6">
            <h3>1. Data Save करणे</h3>
            <pre>{`const user = {
    name: "Vikas",
    age: 40
};

localStorage.setItem(
    "user",
    JSON.stringify(user)
);`}</pre>
            <p>
                JSON.stringify() Object चे JSON String मध्ये रूपांतर
                करून LocalStorage मध्ये Save करते.
            </p>
        </div>

        <div className="col-6">
            <h3>2. Data Get करणे</h3>
            <pre>{`const data = localStorage.getItem("user");

const user = data ? JSON.parse(data) : null;

console.log(user.name);`}</pre>
            <p>
                getItem() मधून String मिळतो.
                JSON.parse() त्याचे पुन्हा JavaScript Object मध्ये
                रूपांतर करते.
            </p>
        </div>

        <div className="col-12">
            <h3>3. JSON.stringify() वापरले नाही तर काय होते?</h3>
            <pre>{`const user = { name: "Vikas" };

localStorage.setItem("user", user);`}</pre>
            <p>
                Object थेट Save केल्यास "[object Object]" असा String
                तयार होतो. हा योग्य JSON Format नाही.
            </p>
            <p><strong>त्यामुळे JSON.parse() करताना Error येतो:</strong></p>
            <pre>{`Uncaught SyntaxError: JSON.parse:
unexpected character at line 1 column 2`}</pre>
            <p>
                त्यामुळे Object किंवा Array Save करताना
                JSON.stringify() वापरणे आवश्यक आहे.
            </p>
        </div>
    </div>

    <hr />

    {/* 5. Redux Cart */}
    <div className="row">
        <div className="col-12">
            <h2>Redux Cart मध्ये JSON.stringify() आणि JSON.parse()</h2>
            <p>
                Redux Cart मधील Product Data LocalStorage मध्ये
                Save करण्यासाठी आणि पुन्हा मिळवण्यासाठी या Methods वापरतो.
            </p>
        </div>

        <div className="col-6">
            <h3>1. Cart Data Save करणे</h3>
            <pre>{`addProductItem: (state, action) => {
    state.items.push({
        ...action.payload,
        quantity: 1
    });

    localStorage.setItem(
        "cart",
        JSON.stringify(state.items)
    );
}`}</pre>
            <p>
                state.items मध्ये Product Objects असतात.
                JSON.stringify() त्यांचे JSON String मध्ये रूपांतर
                करून LocalStorage मध्ये Save करते.
            </p>
        </div>

        <div className="col-6">
            <h3>2. Cart Data Get करणे</h3>
            <pre>{`const initialState = {
    items: localStorage.getItem("cart")
        ? JSON.parse(localStorage.getItem("cart"))
        : []
};`}</pre>
            <p>
                LocalStorage मधून मिळालेला String JSON.parse()
                वापरून पुन्हा Array मध्ये Convert होतो.
                त्यामुळे React UI मध्ये Cart Products दाखवता येतात.
            </p>
        </div>
    </div>

    <hr />

    {/* 6. Summary Table */}
    <div className="row">
        <div className="col-12">
            <h2>JSON.stringify() आणि JSON.parse() - Quick Revision</h2>
            <div className="table-wrapper">
                <table className="custom-table" style={{width: "100%"}}>
                    <thead>
                        <tr>
                            <th style={{width: "33%"}}>Data कुठून घेतला / पाठवला?</th>
                            <th style={{width: "33%"}}>JSON.parse()</th>
                            <th style={{width: "33%"}}>JSON.stringify()</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>jQuery AJAX GET (dataType: "json")</td>
                            <td>गरज नाही</td>
                            <td>गरज नाही</td>
                        </tr>
                        <tr>
                            <td>jQuery AJAX POST (JSON Body)</td>
                            <td>गरज नाही</td>
                            <td>आवश्यक</td>
                        </tr>
                        <tr>
                            <td>Fetch GET (response.json())</td>
                            <td>गरज नाही</td>
                            <td>गरज नाही</td>
                        </tr>
                        <tr>
                            <td>Fetch POST (JSON Body)</td>
                            <td>गरज नाही</td>
                            <td>आवश्यक</td>
                        </tr>
                        <tr>
                            <td>Axios GET (response.data)</td>
                            <td>गरज नाही</td>
                            <td>गरज नाही</td>
                        </tr>
                        <tr>
                            <td>Axios POST (JavaScript Object)</td>
                            <td>गरज नाही</td>
                            <td>साधारणपणे गरज नाही</td>
                        </tr>
                        <tr>
                            <td>LocalStorage (getItem())</td>
                            <td>आवश्यक</td>
                            <td>गरज नाही</td>
                        </tr>
                        <tr>
                            <td>LocalStorage (setItem())</td>
                            <td>गरज नाही</td>
                            <td>आवश्यक</td>
                        </tr>
                        <tr>
                            <td>JSON String Variable</td>
                            <td>आवश्यक</td>
                            <td>गरज नाही</td>
                        </tr>
                        <tr>
                            <td>JavaScript Object / Array Variable</td>
                            <td>गरज नाही</td>
                            <td>JSON String बनवायचा असल्यास आवश्यक</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>

        <div className="col-12">
            <h3>लक्षात ठेवा</h3>
            <div className="row">
                <div className="col-6">
                    <h4>JSON.stringify()</h4>
                    <p>JavaScript Object / Array → JSON String</p>
                    <strong>Data Save / Send करताना</strong>
                </div>
                <div className="col-6">
                    <h4>JSON.parse()</h4>
                    <p>JSON String → JavaScript Object / Array</p>
                    <strong>Data Get करताना</strong>
                </div>
            </div>
        </div>
    </div>

</div>



        </>
    )
}