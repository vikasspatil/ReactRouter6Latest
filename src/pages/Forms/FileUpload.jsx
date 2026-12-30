import { FileUploadImage } from "../../componants/FileUpload/FileUploadImage";
import { FileUploadOnly } from "../../componants/FileUpload/FileUploadOnly";
//import styles from "../../form-control.module.css";
import styles from "form-control.module.css"

export const FileUpload=({pagetitle})=>{
    return(
        <div>
            <FileUploadOnly pagetitle={pagetitle} styles={styles} />
            <hr />
            <FileUploadImage pagetitle={"Image Upload with Preview"} styles={styles} />
        </div>
    )
}