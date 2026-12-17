export const StarRating = ({pagetitle}) => {
    return(
        <>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <div className="container">
                <div className="row">
                    <div className="col-6">
                        <p>1. हा React JS मधील code product.rating नुसार dynamically 5 Star Rating दाखवण्यासाठी वापरला आहे.</p>
                        <pre>{`// Alternative: एकाच useSelector मध्ये सर्व State घेऊ शकता.
const { item, isLoadingMsg, errorMsg } = 
useSelector((state) => state.products);
{item.map((product) => (
    {Array.from({ length: 5 }, (currentval, index) => (
        <span key={index}>
            {index < Math.floor(product.rating) ? "★" : "☆"}
        </span>
    ))}
}`}</pre>
                        <p>2. Array.from()<br />JavaScript मध्ये नवीन Array तयार करण्यासाठी वापरतात.</p>
                        <pre>{`Array.from({ length: 5 })`}</pre>
                        
                        <p>3. यामुळे 5 elements असलेला Array तयार होतो.</p>
                        <pre>{`{ length: 5 }`}</pre>
                        
                        <p>4. Array.from() मध्ये दोन parameters मिळतात.</p>
                        <pre>{`(currentval, index)`}</pre>

                        <p>5. index – प्रत्येक element चा क्रमांक (0 पासून सुरू होतो).</p>
                        <pre>{`1★ index = 0, 2★ index = 1, 3★ index = 2, 4★ index = 3, 5★ index = 4,`}</pre>

                    </div>
                    <div className="col-6">
                        <p>6. Math.floor() decimal number ला खालच्या पूर्णांकामध्ये convert करते.</p>
                        <pre>{`Math.floor(product.rating)`}</pre>
                        <pre>{`Example: product.rating val = 4.8 - Math.floor() = 4`}</pre>

                        <p>7. Ternary Operator ? "" : "". हा condition check करण्यासाठी वापरला जातो.</p>
                        <pre>{`index < Math.floor(product.rating) ? "★" : "☆"`}</pre>
                        <pre>{`जर product.rating ची value 4.5 असेल, तर Array.from() मुळे एकूण 5 वेळा loop चालेल.
Math.floor(product.rating) मुळे 4.5 ची value 4 होईल.
त्यानुसार पहिल्या 4 वेळा ★ (Full Star) आणि शेवटच्या वेळी ☆ (Empty Star) दाखवला जाईल.`}</pre>
                    </div>
                </div>
            </div>
        </>
    )
}