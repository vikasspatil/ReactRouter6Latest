import { useState } from "react";

export const FileUploadOnly = ({pagetitle}) => {
    const[file, setFile] = useState(null);

    const handleFileChange = (e) => {
        setFile(e.target.files[0]);
    }

    const handleFileUpload = () => {
        if(!file) {
            alert("Please select a file");
            return;
        }
        console.log(file);
        alert("File Selected Successfully!");
    }
    return(
        <div>
            <h1 className="page-title">{pagetitle}</h1>
            <hr />
            <input type="file" onChange={handleFileChange} />
            <br /><br />
            {file && (
                <p>
                    File Name: {file.name}
                </p>
            )}
            <button onClick={handleFileUpload}>Upload File</button>
        </div>
    )
}