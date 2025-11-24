import React from "react";
import HeroSection from "./HeroSection";
import WelcomeSection from "./Welcome.jsx";
// import SkillingPath from "./SkillingPath.jsx";

function Body() {
    return (
        <body className="Body">
             <HeroSection/>
             <WelcomeSection/>
             {/* <SkillingPath/> */}
        </body>
    )
}
 
export default Body;