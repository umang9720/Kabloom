import React from "react";
import "./Layout.css";
import Navbar from "./Navbar";
import Footer from "./Footer";



const Layout:React.FC<{children:React.ReactNode}>=({children})=>{
    return(
        <div className="mainLayout">
            <div className="navBar">
                <Navbar/>
            </div>
            <div className="mainContent">
                {children}
            </div>
            <div className="footer">
                <Footer />
            </div>
        </div>
    )
}
export default Layout