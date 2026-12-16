export const JsonStringifyParse = ({pagetitle}) => {
    return(
        <>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <div className="container">
                <div className="row">
                    <div className="col-12">
                        <p>React JS / JavaScript मध्ये JSON.parse() आणि JSON.stringify() या दोन्ही methods JSON data सोबत काम करण्यासाठी वापरल्या जातात. पण दोघांचे काम एकमेकांच्या उलट आहे.</p>
                    </div>
                    <div className="col-6">
                        <h3>1. JSON.stringify()</h3>
                        <p>JavaScript Object ला JSON String मध्ये convert करते.</p>
                        <pre>{`const user = {id: 1, name: "Vikas", age: 40};

const result = JSON.stringify(user);

console.log(result);
Output:
{"id":1,"name":"Vikas","age":40}`}</pre>                                                
                    </div>
                    <div className="col-6">
                        <h3>2. JSON.parse()</h3>
                        <p>JSON String ला JavaScript Object मध्ये convert करते.</p>
                        <pre>{`const user = '{"id":1,"name":"Vikas","age":40}';

const result = JSON.parse(user);

console.log(result);
console.log(result.name);
Output:
{"id":1,"name":"Vikas","age":40}
Vikas`}</pre>
                    </div>
                </div>
                <hr />
                <div className="row">                    
                    <div className="col-12">
                        <p>AJAX मध्ये सुद्धा Server वर Date पाठवताना आणि Server वरून Date घेताना JavaScript मधील तेच methods वापरले जातात.</p>
                    </div>                    
                    <div className="col-6">
                        <h3>1. AJAX POST – Server वर Date पाठवणे</h3>
                        <pre>{`const userData = {
    name: "Vikas",
    createdAt: new Date().toISOString()
};

$.ajax({
    url: "/api/users",
    type: "POST",
    contentType: "application/json",
    data: JSON.stringify(userData),

    success: function (response) {
        console.log(response);
    }
});`}</pre>
                        <p>इथे:</p>
                        <p>toISOString() – Date ला ISO String मध्ये convert करते.</p>
                        <p>JSON.stringify() – JavaScript Object ला JSON String मध्ये convert करते.</p>
                        <p>contentType – Server ला JSON data पाठवत आहोत हे सांगते.</p>
                    </div>
                    <div className="col-6">
                        <h3>2. AJAX GET – Server वरून Date घेणे</h3>
                        <pre>{`$.ajax({
    url: "/api/users",
    type: "GET",
    dataType: "json",

    success: function (response) {

        const userDate = new Date(response.createdAt);

        console.log(userDate);
        console.log(userDate.toLocaleDateString());
    }
});`}</pre>
                        <p>इथे:</p>
                        <p>dataType: "json" – Response JSON format मध्ये अपेक्षित आहे.</p>
                        <p>new Date() – Server कडून आलेल्या Date String चे JavaScript Date Object बनवते.</p>
                    </div>
                </div>
                <hr />                
                <div className="row">
                    <div className="col-12"><strong>प्रत्येक वेळी JSON.parse() करण्याची गरज नसते. तुम्ही कोणत्या पद्धतीने Server कडून Data GET करता त्यावर ते अवलंबून आहे.</strong></div>
                    <div className="col-4">
                        <h4>1. jQuery AJAX मध्ये</h4>
                        <pre>{`$.ajax({
    url: "/api/users",
    type: "GET",
    dataType: "json",

    success: function (response) {
        console.log(response.name);
    }
});`}</pre>
                        <p>इथे JSON.parse() करण्याची गरज नाही.<br />कारण dataType: "json" मुळे jQuery आपोआप JSON Parse करते.</p>
                    </div>
                    <div className="col-4">
                        <h4>2. Fetch API मध्ये</h4>
                        <pre>{`fetch("/api/users")
    .then(response => response.json())
    .then(data => {
        console.log(data.name);
    });`}</pre>
                        <p>इथे response.json() JSON ला JavaScript Object मध्ये convert करते.</p>
                    </div>
                    <div className="col-4">
                        <h4>3. LocalStorage मधून Data GET करताना</h4>
                        <pre>{`const data = localStorage.getItem("user");

const user = JSON.parse(data);

console.log(user.name);`}</pre>
                        <p>इथे JSON.parse() आवश्यक आहे, कारण LocalStorage मधून String मिळते.</p>
                    </div>
                    <div className="col-12">
                        <h3>लक्षात ठेवा</h3>
                        <div className="table-wrapper">
                            <table style={{"width": "100%"}} className="custom-table">
                                <thead>
                                    <tr>
                                        <th>Data कुठून घेतला?</th>
                                        <th style={{"width":"20%"}}>JSON Parse</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>jQuery AJAX (dataType: "json")</td>
                                        <td>गरज नाही</td>
                                    </tr>
                                    <tr>
                                        <td>Fetch API (response.json())</td>
                                        <td>गरज नाही</td>
                                    </tr>
                                    <tr>
                                        <td>Axios (response.data)</td>
                                        <td>गरज नाही</td>
                                    </tr>
                                    <tr>
                                        <td>LocalStorage (getItem())</td>
                                        <td>आवश्यक</td>
                                    </tr>
                                    <tr>
                                        <td><strong>JSON String variable</strong></td>
                                        <td>आवश्यक</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>                        
                    </div>
                    <div className="col-12">
                        <p><strong>JSON String Variable म्हणजे ज्या JavaScript variable मध्ये JSON Data हा String स्वरूपात (Text स्वरूपात) store केलेला असतो.</strong></p>                        
                    </div>
                    <div className="col-4">
                        <h4>1. JSON String Variable</h4>
                        <pre>{`const user = '{"id":1,"name":"Vikas","age":40}';

console.log(typeof user);`}</pre>
                        <p>Output:<br />string</p>
                    </div>
                    <div className="col-4">
                        <h4>2. JSON.parse() वापरून Object बनवणे</h4>
                        <pre>{`const user = '{"id":1,"name":"Vikas","age":40}';

const userData = JSON.parse(user);

console.log(userData.name);
console.log(typeof userData);`}</pre>
                        <p>Output:<br />Vikas object</p>
                    </div>
                    <div className="col-4">
                        <h4>3. JavaScript Object आणि JSON String मधील फरक</h4>
                        <p><strong>JSON String</strong></p>
                        <pre>{`const user = '{"name":"Vikas"}';`}</pre>
                        <p>Output:<br />typeof user = "string"</p>
                        <p><strong>JavaScript Object</strong></p>
                        <pre>{`const user = { name: "Vikas" };`}</pre>
                        <p>Output:<br />typeof user = "object"</p>
                    </div>
                </div>
            </div>
        </>
    )
}