import React from "react";
import "./Footer.css";



const Footer:React.FC=()=>{
    return(
        <div className="footerContainer">
            <div className="leftSide">
                Left Links
            </div>
            <div className="rightSide">
                Right Links
            </div>
        </div>
    )
}
export default Footer