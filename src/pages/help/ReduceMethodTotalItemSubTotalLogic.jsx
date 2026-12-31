export const ReduceMethodTotalItemSubTotalLogic = ({pagetitle}) => {
    return(
        <>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <div className="container">
                <div className="row">
                    <div className="col-12">

                        <h3>1. प्रत्येक भागाचा अर्थ</h3>

                        <pre><code>{`const totalItems = cartItemSelector.reduce(
    (total, item) => total + item.quantity, 0
);`}</code></pre>
                        <div className="table-wrapper">
                            <table className="custom-table" style={{"width": "100%"}}>
                                <thead>
                                    <tr>
                                        <th>Code</th>
                                        <th>अर्थ</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>cartItemSelector</td>
                                        <td>Cart मधील सर्व Products</td>
                                    </tr>
                                    <tr>
                                        <td>reduce()</td>
                                        <td>Array मधील सर्व Values एकत्र करणे</td>
                                    </tr>
                                    <tr>
                                        <td>total</td>
                                        <td>आतापर्यंतची एकूण Quantity</td>
                                    </tr>
                                    <tr>
                                        <td>item</td>
                                        <td>सध्याचा Product</td>
                                    </tr>
                                    <tr>
                                        <td>item.quantity</td>
                                        <td>त्या Product ची Quantity</td>
                                    </tr>
                                    <tr>
                                        <td>0</td>
                                        <td>सुरुवातीची Value</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                    </div>
                    <div className="col-12">
                        <h3>Question:</h3>
                        <p>total = आतापर्यंतची एकूण Quantity. reduce() मध्ये Quantity चीच बेरीज का होते? Product मधील Price किंवा इतर Properties ची बेरीज का होत नाही?</p>

                        <div className="answer">
                            <strong>Answer:</strong>
                            <p>
                                छान प्रश्न! <strong>total</strong> स्वतःहून Quantity घेत नाही. <strong>reduce()</strong> मधील आपण लिहिलेल्या Logic मुळे total मध्ये Quantity जमा होत जाते.
                            </p>
                        </div>
                    </div>
                    <div className="col-6">
                        <h3>1. Reduce Code</h3>
                        <pre><code>{`const totalItems = cartItemSelector.reduce(
    (total, item) => total + item.quantity, 0
);`}</code></pre>
                    </div>
                    <div className="col-6">
                        <h3>2. Example</h3>
                        <pre><code>{`const cartItemSelector = [
    { id: 1, title: "Mobile", price: 10000, quantity: 2 },
    { id: 2, title: "Laptop", price: 20000, quantity: 1 },
    { id: 3, title: "Mouse", price: 500, quantity: 3 }
];`}</code></pre>
                    </div>
                
                    <div className="col-12">
                        <h3>3. Total Quantity Calculation</h3>
                        <div className="table-wrapper">
                            <table className="custom-table" style={{"width": "100%"}}>
                                <thead>
                                    <tr>
                                        <th>Step</th>
                                        <th>total</th>
                                        <th>item.quantity</th>
                                        <th>Calculation</th>
                                        <th>Result</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Start</td>
                                        <td>0</td>
                                        <td>-</td>
                                        <td>Initial Value</td>
                                        <td>0</td>
                                    </tr>
                                    <tr>
                                        <td>1</td>
                                        <td>0</td>
                                        <td>2</td>
                                        <td>0 + 2</td>
                                        <td>2</td>
                                    </tr>
                                    <tr>
                                        <td>2</td>
                                        <td>2</td>
                                        <td>1</td>
                                        <td>2 + 1</td>
                                        <td>3</td>
                                    </tr>
                                    <tr>
                                        <td>3</td>
                                        <td>3</td>
                                        <td>3</td>
                                        <td>3 + 3</td>
                                        <td>6</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                    <div className="col-12">
                        <div className="result">
                            <strong>Final Output:</strong>
                            <h3>totalItems = 6;</h3>
                        </div>

                        <h3>4. बाकीच्या Values का घेत नाही?</h3>

                        <p>
                            कारण आपण Code मध्ये कोणती Property वापरायची
                            हे स्वतः ठरवतो.
                        </p>
                    </div>
                    <div className="col-4">
                        <strong>Total Price:</strong>
                        <pre><code>{`const totalPrice = cartItemSelector.reduce(
    (total, item) => total + item.price, 0
);`}</code></pre>
                    </div>
                    <div className="col-4">
                        <strong>Total Quantity:</strong>
                        <pre><code>{`const totalItems = cartItemSelector.reduce(
    (total, item) => total + item.quantity, 0
);`}</code></pre>
                    </div>
                    <div className="col-4">
                        <strong>Subtotal:</strong>
                        <pre><code>{`const subTotal = cartItemSelector.reduce(
    (total, item) => total + (item.price * item.quantity), 0
);`}</code></pre>
                    </div>
                    <div className="col-12">
                        <h3>5. लक्षात ठेवा</h3>

                        <ul>
                            <li><code>item.quantity</code> → Quantity ची बेरीज.</li>
                            <li><code>item.price</code> → Price ची बेरीज.</li>
                            <li><code>item.price * item.quantity</code> → Subtotal.</li>
                        </ul>

                        <div className="answer">
                            <strong>Important Note:</strong>
                            <p>
                                reduce() काय जमा करणार हे आपण त्यामधील
                                Logic ठरवतो. reduce() चा वापर Array मधील
                                अनेक Values एकत्र करून एक Final Value मिळवण्यासाठी होतो.
                            </p>
                        </div>
                    </div>
                </div>
        </div>
        </>
    )
}