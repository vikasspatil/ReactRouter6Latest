export const FindFindIndexIndexOfFilterSomeReduceInclude = ({pagetitle}) => {
    return(
        <>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            
<div className="container">
    <div className="row">

        {/* 1. find() */}
        <div className="col-12">
            <h3>1. find()</h3>
            <p><strong>उपयोग:</strong> Array मधून Condition नुसार पहिला जुळणारा Element शोधण्यासाठी.</p>
            <div className="row">
                <div className="col-6">
                    <h4>JavaScript</h4>
                    <pre><code>{`Normal JavaScript Example 1:
const numbers = [10, 20, 30, 40];

const result = numbers.find((item) => item > 20);

console.log(result);
// Output: 30

Example 2: Specific Value शोधणे
const result = numbers.find((item) => item === 20);

console.log(result);
// Output: 20

Example 3: Object मधील Specific ID शोधणे
const products = [
    {id: 1, name: "Mobile"},
    {id: 2, name: "Laptop"},
    {id: 3, name: "Mouse"}
];

const result = products.find((item) => item.id === 2);

console.log(result);
// Output: {id: 2, name: "Laptop"}`}</code></pre>
                </div>
                <div className="col-6">
                    <h4>React JS (Redux Toolkit)</h4>
                    <pre><code>{`React JS (Redux Toolkit) Example:

const initialState = {
    items: [
        {id: 1, name: "Mobile"},
        {id: 2, name: "Laptop"},
        {id: 3, name: "Mouse"}
    ]
};

const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        findProduct: (state, action) => {
            const result = state.items.find(
                (item) => item.id === action.payload.id
            );
            console.log(result);
        }
    }
});

dispatch(findProduct({id: 2}));

// Output:
// {id: 2, name: "Laptop"}

लक्षात ठेवा:
find() ला Condition Match होणारा पहिला Element मिळतो.
Match न झाल्यास undefined मिळते.
find() नवीन Array Return करत नाही.`}</code></pre>
                </div>
            </div>
        </div>


        {/* 2. findIndex() */}
        <div className="col-12">
            <h3>2. findIndex()</h3>
            <p><strong>उपयोग:</strong> Array मधून Condition नुसार पहिल्या Match होणाऱ्या Element चा Index शोधण्यासाठी.</p>
            <div className="row">
                <div className="col-6">
                    <h4>JavaScript</h4>
                    <pre><code>{`Normal JavaScript Example 1:
const numbers = [10, 20, 30, 40];

const result = numbers.findIndex((item) => item === 20);
console.log(result);
// Output: 1

समजून घ्या:
10 चा Index 0 आहे.
20 चा Index 1 आहे.
30 चा Index 2 आहे.
40 चा Index 3 आहे.

Example 2: Object मधील Specific ID शोधणे

const products = [
    {id: 1, name: "Mobile"},
    {id: 2, name: "Laptop"},
    {id: 3, name: "Mouse"},
    {id: 4, name: "Keyboard"}
];

const result = products.findIndex((item) => item.id === 3);

console.log(result);
// Output: 2`}</code></pre>
                </div>
                <div className="col-6">
                    <h4>React JS (Redux Toolkit)</h4>
                    <pre><code>{`React JS (Redux Toolkit) Example:

const initialState = {
    items: [
        {id: 1, name: "Mobile"},
        {id: 2, name: "Laptop"},
        {id: 3, name: "Mouse"}
    ]
};

const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        findProductIndex: (state, action) => {
            const result = state.items.findIndex(
                (item) => item.id === action.payload.id
            );
            console.log(result);
        }
    }
});

dispatch(findProductIndex({id: 3}));
// Output: 2

लक्षात ठेवा:
findIndex() पहिल्या Match होणाऱ्या Element चा Index Return करते.
Match न झाल्यास -1 मिळतो.`}</code></pre>
                </div>
            </div>
        </div>

        {/* 3. indexOf() */}
        <div className="col-12">
            <h3>3. indexOf()</h3>
            <p><strong>उपयोग:</strong> String किंवा Array मध्ये एखादी Value किंवा Text आहे का आणि असल्यास त्याचा Index शोधण्यासाठी.</p>
            <div className="row">
                <div className="col-6">
                    <h4>JavaScript</h4>
                    <pre><code>{`Normal JavaScript Example 1: Array मध्ये Value शोधणे

const numbers = [10, 20, 30, 40];
const result = numbers.indexOf(30);
console.log(result);
// Output: 2

Example 2: Array मध्ये Value उपलब्ध आहे का?
const numbers = [10, 20, 30, 40];
const result = numbers.indexOf(50);
console.log(result);
// Output: -1

समजून घ्या:
50 ही Value Array मध्ये उपलब्ध नाही.
म्हणून -1 मिळतो.

Example 3: URL मध्ये Specific Text शोधणे
const href = window.location.href;
const result = href.indexOf("product");
console.log(result);

// URL मध्ये product असल्यास:
// Positive Index मिळेल.

// URL मध्ये product नसल्यास:
// -1 मिळेल.

Example 4: URL मध्ये Product आहे का तपासणे
const href = window.location.href;
if (href.indexOf("product") !== -1) {
    console.log("Product URL Available");
} else {
    console.log("Product URL Not Available");
}`}</code></pre>
                </div>
                <div className="col-6">
                    <h4>React JS (Redux Toolkit)</h4>
                    <pre><code>{`React JS (Redux Toolkit) Example:

const initialState = {
    items: [10, 20, 30, 40]
};
const numbersSlice = createSlice({
    name: "numbers",
    initialState,
    reducers: {
        checkNumber: (state, action) => {
            const index = state.items.indexOf(
                action.payload
            );
            if (index !== -1) {
                console.log("Value Found:", index);
            } else {
                console.log("Value Not Found");
            }
        }
    }
});
dispatch(checkNumber(30));
// Output: Value Found: 2

dispatch(checkNumber(50));
// Output: Value Not Found

लक्षात ठेवा:
indexOf() Value चा पहिला Index Return करते.
Value Match न झाल्यास -1 Return करते.
String आणि Array दोन्हीसाठी वापरता येते.`}</code></pre>
                </div>
            </div>
        </div>

        {/* 4. filter() */}
        <div className="col-12">
            <h3>3. filter()</h3>
            <p><strong>उपयोग:</strong> Array मधील Condition शी जुळणारे सर्व Elements निवडून नवीन Array तयार करण्यासाठी.</p>
            <div className="row">
                <div className="col-6">
                    <h4>JavaScript</h4>
                    <pre><code>{`Normal JavaScript Example 1:
const numbers = [10, 20, 30, 40];
const result = numbers.filter((item) => item > 20);
console.log(result);
// Output: [30, 40]

Example 2: Specific ID वगळणे
const products = [
    {id: 2},
    {id: 3},
    {id: 4},
    {id: 5}
];
const result = products.filter((item) => item.id !== 3);
console.log(result);
// Output: [{id: 2}, {id: 4}, {id: 5}]

Example 3: Specific ID शोधणे
const result = products.filter((item) => item.id === 3);
console.log(result);
// Output: [{id: 3}]`}</code></pre>
                </div>
                <div className="col-6">
                    <h4>React JS (Redux Toolkit)</h4>
                    <pre><code>{`React JS (Redux Toolkit) Example 1:
Specific ID नुसार Product Remove करणे.
const initialState = {
    items: [
        {id: 2},
        {id: 3},
        {id: 4},
        {id: 5}
    ]
};
const productsSlice = createSlice({
    name: "products",
    initialState,
    reducers: {
        removeProduct: (state, action) => {
            state.items = state.items.filter(
                (item) => item.id !== action.payload.id
            );
        }
    }
});
dispatch(removeProduct({id: 3}));
// Output:
// [{id: 2}, {id: 4}, {id: 5}]

Example 2: Specific ID चे Product शोधणे
findProducts: (state, action) => {
    const result = state.items.filter(
        (item) => item.id === action.payload.id
    );
    console.log(result);
}
dispatch(findProducts({id: 3}));
// Output:
// [{id: 3}]

// लक्षात ठेवा:
filter() सर्व Matching Elements चा नवीन Array Return करते.
Match न झाल्यास Empty Array [] मिळतो.`}</code></pre>
                </div>
            </div>
        </div>

        {/* 5. includes() */}
        <div className="col-12">
            <h3>4. includes()</h3>
            <p><strong>उपयोग:</strong> Array मध्ये एखादी Value उपलब्ध आहे की नाही हे तपासण्यासाठी.</p>
            <div className="row">
                <div className="col-6">
                    <h4>JavaScript</h4>
                    <pre><code>{`Normal JavaScript Example 1:
const fruits = ["Apple", "Mango", "Banana"];
const result = fruits.includes("Mango");
console.log(result);
// Output: true

Example 2: Number तपासणे

const numbers = [10, 20, 30, 40];
const result = numbers.includes(30);
console.log(result);
// Output: true

Example 3: Object मधील ID तपासणे

const products = [
    {id: 1, name: "Mobile"},
    {id: 2, name: "Laptop"},
    {id: 3, name: "Mouse"}
];

// आधी Object मधून IDs चा Array तयार करणे.
const productIds = products.map((item) => item.id);

const result = productIds.includes(2);

console.log(result);
// Output: true`}</code></pre>
                </div>
                <div className="col-6">
                    <h4>React JS (Redux Toolkit)</h4>
                    <pre><code>{`React JS (Redux Toolkit) Example:

const initialState = {
    productIds: [1, 2, 3, 4]
};

const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const isExist = state.productIds.includes(
                action.payload.id
            );
            if (!isExist) {
                state.productIds.push(action.payload.id);
            }
        }
    }
});

dispatch(addToCart({id: 3}));

// Output:
// [1, 2, 3, 4]
// ID 3 आधीपासून असल्यामुळे पुन्हा Add होणार नाही.

लक्षात ठेवा:
includes() Value तपासते आणि true / false Return करते.
Object मधील ID तपासण्यासाठी आधी IDs चा Array तयार करावा लागतो.`}</code></pre>
                </div>
            </div>
        </div>

        {/* 6. some() */}
        <div className="col-12">
            <h3>5. some()</h3>
            <p><strong>उपयोग:</strong> Array मधील कमीत कमी एक Element दिलेल्या Condition शी Match होतो का हे तपासण्यासाठी.</p>
            <div className="row">
                <div className="col-6">
                    <h4>JavaScript</h4>
                    <pre><code>{`Normal JavaScript Example 1:
const numbers = [10, 20, 30, 40];
const result = numbers.some((item) => item > 30);
console.log(result);
// Output: true

समजून घ्या:
40 ही Value 30 पेक्षा मोठी आहे.
म्हणून true मिळते.

Example 2: Object मधील ID तपासणे

const products = [
    {id: 1, name: "Mobile"},
    {id: 2, name: "Laptop"},
    {id: 3, name: "Mouse"}
];
const result = products.some((item) => item.id === 2);
console.log(result);
// Output: true`}</code></pre>
                </div>
                <div className="col-6">
                    <h4>React JS (Redux Toolkit)</h4>
                    <pre><code>{`React JS (Redux Toolkit) Example:

const initialState = {
    items: [
        {id: 1, name: "Mobile"},
        {id: 2, name: "Laptop"}
    ]
};
const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {
        addToCart: (state, action) => {
            const isExist = state.items.some(
                (item) => item.id === action.payload.id
            );
            if (!isExist) {
                state.items.push(action.payload);
            }
        }
    }
});

dispatch(addToCart({id: 2, name: "Laptop"}));
// Output:
// आधीपासून ID 2 असल्यामुळे नवीन Product Add होणार नाही.

dispatch(addToCart({id: 3, name: "Mouse"}));
// Output:
// ID 3 नसल्यामुळे नवीन Product Add होईल.

लक्षात ठेवा:
some() Condition Match झाल्यावर true Return करते.
एकही Match न झाल्यास false Return करते.
includes() आणि some() दोन्ही तपासणीसाठी वापरतात.
पण some() मध्ये आपण Custom Condition लिहू शकतो.`}</code></pre>
                </div>
            </div>
        </div>

        {/* 7. reduce() */}
        <div className="col-12">
            <h3>6. reduce()</h3>
            <p><strong>उपयोग:</strong> Array मधील सर्व Values एकत्र करून एकच Result तयार करण्यासाठी.</p>
            <div className="row">
                <div className="col-6">
                    <h4>JavaScript</h4>
                    <pre><code>{`Normal JavaScript Example 1: Numbers ची बेरीज
const numbers = [10, 20, 30, 40];
const total = numbers.reduce(
    (sum, item) => sum + item, 0
);
console.log(total);
// Output: 100

समजून घ्या:
sum = आतापर्यंतची बेरीज.
item = Array मधील सध्याचा Number.
0 = सुरुवातीची Value.

Example 2: Cart मधील Total Quantity

const cartItems = [
    {name: "Mobile", quantity: 2},
    {name: "Laptop", quantity: 1},
    {name: "Mouse", quantity: 3}
];
const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity, 0
);
console.log(totalItems);
// Output: 6

Example 3: Cart मधील Total Price

const cartItems = [
    {name: "Mobile", price: 10000, quantity: 2},
    {name: "Laptop", price: 50000, quantity: 1},
    {name: "Mouse", price: 500, quantity: 3}
];
const totalPrice = cartItems.reduce(
    (total, item) => total + (item.price * item.quantity), 0
);
console.log(totalPrice);
// Output: 71500`}</code></pre>
                </div>
                <div className="col-6">
                    <h4>React JS (Redux Toolkit)</h4>
                    <pre><code>{`React JS (Redux Toolkit) Example:

const initialState = {
    items: [
        {id: 1, name: "Mobile", price: 10000, quantity: 2},
        {id: 2, name: "Laptop", price: 50000, quantity: 1},
        {id: 3, name: "Mouse", price: 500, quantity: 3}
    ]
};
const cartSlice = createSlice({
    name: "cart",
    initialState,
    reducers: {

        // Reducer मध्ये Calculation
        showCartTotal: (state) => {
            const totalItems = state.items.reduce(
                (total, item) => total + item.quantity, 0
            );
            const totalPrice = state.items.reduce(
                (total, item) => total + (item.price * item.quantity), 0
            );
            console.log("Total Quantity:", totalItems);
            console.log("Total Price:", totalPrice);
        }
    }
});

// लक्षात ठेवा:
// Reducer मध्ये Calculation करून console.log करू शकतो.
// UI मध्ये दाखवण्यासाठी Selector वापरून
// Component मध्ये reduce() वापरणे अधिक योग्य आहे.

लक्षात ठेवा:
reduce() एकच Result Return करते.
तो Number, String, Object किंवा Array असू शकतो.`}</code></pre>
                </div>
            </div>
            <p><strong>समजून घ्या:</strong> Cart मधील प्रत्येक Product ची Quantity एकत्र करून Total Quantity 6 मिळते. तसेच Price × Quantity करून Total Price मिळवता येते.</p>
        </div>

        <div className="col-6">
            <h3>Array Number Example</h3>
            <pre>
                <code>
                    {`const numbers = [10, 20, 30, 40];

// 1. find()
numbers.find((item) => item > 20);
// Output: 30

// 2. findIndex()
numbers.findIndex((item) => item === 20);
// Output: 1

// 3. indexOf()
numbers.indexOf(30);
// Output: 2

const href = window.location.href;
if (href.indexOf("product") !== -1) {
    console.log("Product URL Available");
} else {
    console.log("Product URL Not Available");
}

// 4. filter()
numbers.filter((item) => item > 20);
// Output: [30, 40]

// 5. some()
numbers.some((item) => item > 30);
// Output: true

// 6. reduce()
numbers.reduce((total, item) => total + item, 0);
// Output: 100

// 7. includes()
numbers.includes(20);
// Output: true`}
                </code>
            </pre>
        </div>
        <div className="col-6">
            <h3>Array Object Example</h3>
            <pre>
                <code>
                    {`const numbers = [{id: 2}, {id: 4}, {id: 5}];

// 1. find()
numbers.find((item) => item.id > 2);
// Output: {id: 4}

// 2. findIndex()
numbers.findIndex((item) => item.id === 4);
// Output: 1

// 3. indexOf()
numbers.map((item) => item.id).indexOf(4);
// Output: 1

// 4. filter()
numbers.filter((item) => item.id > 2);
// Output: [{id: 4}, {id: 5}]

// 5. some()
numbers.some((item) => item.id > 4);
// Output: true

// 6. reduce()
numbers.reduce((total, item) => total + item.id, 0);
// Output: 11

// 7. includes()
numbers.map((item) => item.id).includes(4);
// Output: true`}
                </code>
            </pre>
        </div>

        {/* 11. Quick Revision */}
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
                            <td>Element / undefined</td>
                        </tr>
                        <tr>
                            <td>findIndex()</td>
                            <td>पहिल्या Match चा Index शोधणे</td>
                            <td>Index / -1</td>
                        </tr>
                        <tr>
                            <td>filter()</td>
                            <td>सर्व Matching Elements शोधणे</td>
                            <td>New Array</td>
                        </tr>
                        <tr>
                            <td>includes()</td>
                            <td>Value आहे का तपासणे</td>
                            <td>true / false</td>
                        </tr>
                        <tr>
                            <td>some()</td>
                            <td>कमीत कमी एक Element Condition Match करतो का?</td>
                            <td>true / false</td>
                        </tr>
                        <tr>
                            <td>reduce()</td>
                            <td>सर्व Values एकत्र करून Result तयार करणे</td>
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