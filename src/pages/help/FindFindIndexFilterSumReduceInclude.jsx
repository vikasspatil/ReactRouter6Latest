export const FindFindIndexFilterSumReduceInclude = ({pagetitle}) => {
    return(
        <>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <div className="container">
                <div className="row">
                    <div className="col-6">
                        <h3>1. find()</h3>
                        <p><strong>उपयोग:</strong> Array मधून Condition नुसार पहिला जुळणारा Element शोधण्यासाठी.</p>

                        <pre>
                            <code>{`const numbers = [10, 20, 30, 40];
const result = numbers.find((item) => item > 20);
console.log(result); // 30

Example 2
const result = numbers.find((item) => item === 20);
console.log(result);
Output: 20`}</code>
                        </pre>

                        <p><strong>समजून घ्या:</strong> 20 पेक्षा मोठी पहिली Value शोधून देते.</p>
                    </div>

                    <div className="col-6">
                        <h3>2. findIndex()</h3>
                        <p><strong>उपयोग:</strong> Condition पूर्ण करणाऱ्या पहिल्या Element चा Index शोधण्यासाठी.</p>

                        <pre>
                            <code>{`const numbers = [10, 20, 30, 40];
const result = numbers.findIndex((item) => item > 20);
console.log(result); // 2`}</code>
                        </pre>

                        <p><strong>समजून घ्या:</strong> 30 चा Index 2 आहे, म्हणून Output 2 मिळतो.</p>
                    </div>

                    <div className="col-6">
                        <h3>3. filter()</h3>
                        <p><strong>उपयोग:</strong> Array मधील दिलेल्या Condition शी जुळणारे सर्व Elements निवडून त्यांचा नवीन Array तयार करण्यासाठी.</p>

                        <pre>
                            <code>{`Example: 1
const numbers = [{id:2}, {id:3}, {id:4}, {id:5}];
const result = numbers.filter((item) => item.id > 3);
//React Ex.
//const result = numbers.filter((item) => item.id > action.payload.id);
console.log(result);
// Output:
// [{id:4}, {id:5}]

Example 2
const numbers = [{id:2}, {id:3}, {id:4}, {id:5}];
const result = numbers.filter((item) => item.id != 3);
//React Ex.
//const result = numbers.filter((item) => item.id != action.payload.id);
console.log(result);
// Output:
// [{id:2}, {id:4}, {id:5}]

Example 3
const numbers = [{id:2}, {id:3}, {id:4}, {id:5}];
const result = numbers.filter((item) => item.id === 3);
//React Ex.
//const result = numbers.filter((item) => item.id === action.payload.id);
console.log(result);
// Output:
// [{id:3}]`}</code>
                        </pre>

                        <p><strong>समजून घ्या:</strong> id 3 पेक्षा मोठी असलेले सर्व Objects Return करते.</p>
                    </div>

                    <div className="col-6">
                        <h3>4. includes()</h3>
                        <p><strong>उपयोग:</strong> Array मध्ये एखादी Value उपलब्ध आहे की नाही हे तपासण्यासाठी.</p>

                        <pre>
                            <code>{`const fruits = ["Apple", "Mango", "Banana"];
const result = fruits.includes("Mango");
console.log(result); // true`}</code>
                        </pre>

                        <p><strong>समजून घ्या:</strong> Mango Array मध्ये असल्यामुळे true मिळते.</p>
                    </div>

                    <div className="col-6">
                        <h3>5. Sum (reduce)</h3>
                        <p><strong>उपयोग:</strong> Array मधील सर्व Numbers ची बेरीज करण्यासाठी.</p>

                        <pre>
                            <code>{`const numbers = [10, 20, 30, 40];
const total = numbers.reduce(
    (sum, item) => sum + item, 0
);
console.log(total); // 100`}</code>
                        </pre>

                        <p><strong>समजून घ्या:</strong> सर्व Numbers एकत्र करून त्यांची बेरीज करते.</p>
                    </div>

                    <div className="col-6">
                        <h3>6. reduce()</h3>
                        <p><strong>उपयोग:</strong> Array मधील सर्व Values एकत्र करून एकच Result तयार करण्यासाठी.</p>

                        <pre>
                            <code>{`const cartItems = [
    { name: "Mobile", quantity: 2 },
    { name: "Laptop", quantity: 1 },
    { name: "Mouse", quantity: 3 }
];
const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity, 0
);
console.log(totalItems); // 6`}</code>
                        </pre>

                        <p><strong>समजून घ्या:</strong> Cart मधील सर्व Products ची Quantity एकत्र करून Total 6 मिळते.</p>
                    </div>
                    
                    <div className="col-12">
                        <h3>7. Quick Revision</h3>

                        <div className="table-wrapper">
                            <table className="custom-table" style={{"width": "100%"}}>
                                <thead>
                                    <tr>
                                        <th>Method</th>
                                        <th>उपयोग</th>
                                        <th>Return Value</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>find()</td>
                                        <td>पहिला Match शोधणे</td>
                                        <td>Element</td>
                                    </tr>
                                    <tr>
                                        <td>findIndex()</td>
                                        <td>पहिल्या Match चा Index शोधणे</td>
                                        <td>Index</td>
                                    </tr>
                                    <tr>
                                        <td>sum (reduce)</td>
                                        <td>बेरीज करणे</td>
                                        <td>Number</td>
                                    </tr>
                                    <tr>
                                        <td>includes()</td>
                                        <td>Value आहे का तपासणे</td>
                                        <td>true / false</td>
                                    </tr>
                                    <tr>
                                        <td>reduce()</td>
                                        <td>सर्व Values एकत्र करणे</td>
                                        <td>Single Result</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>            
        </>
    )
}