import { useState, useEffect } from "react";

export const FileUploadImage = ({pagetitle, styles}) => {
    // Image Preview साठी State
    const[image, setImage] = useState(null);

    // Image Select केल्यावर
    const handleImageChange = (event) => {
        const selectedImage = event.target.files[0];
        if(selectedImage) {
            // Previous Preview URL remove करा
            if(image){
                URL.revokeObjectURL(image);
            }
            // New Image URL तयार करा
            const imageURL = URL.createObjectURL(selectedImage);

            // State Update
            setImage(imageURL);
        }
    }
    // Component Unmount झाल्यावर URL clean करा
    useEffect(()=>{
        return() => {
            if(image){
                URL.revokeObjectURL(image);
            }
        }
    },[image]);
    return(
        <>
            <div className="container">
                <div className="row">
                    <div className="col-12"><h1>{pagetitle}</h1></div>
                    <div className="col-6">
                        <label className="form-label">Select Image</label>
                        <input type="file" className={styles.formcontrol} accept="image/*" onChange={handleImageChange} />
                    </div>
                    <div className="col-6">
                        {image && (
                            <div>
                                <h5>Image Preview</h5>
                                <img
                                    src={image}
                                    alt="Preview"
                                    width="200"
                                    className="img-thumbnai"
                                />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    )
}