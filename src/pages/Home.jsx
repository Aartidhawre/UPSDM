import React from "react";
import { Link } from "react-router-dom";
import Header from "../components/Header.jsx";
import Body from "../components/Body.jsx"


function Home() {
  return (
    <>
    <Header/>
    <Body/>
 
     <Link to="/Home">Logout</Link>
    </>
      
     
   
  );
}

export default Home;