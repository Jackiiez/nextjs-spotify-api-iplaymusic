// "use client"
// import { GloabelContext } from "../gloabelContext";
// import React, { useContext, useState } from 'react';
import Navigation from '../../componets/navigation';
import Featuredheader from "../../componets/Featured-header";
import Featured from "../../componets/Featured";

//MAIN FORSIDE

export const metadata = {
  title: "Featured"
}

function Frontpage({ index }) {
    // const [by, setBy] = useState("featured");
  // Tilgår farve-tilstand og setColor-funktion fra konteksten

  

  // Definerer stilarter til lys og mørk tema
  const styleLight = {
    backgroundColor: "#FFF",
    color: "#333"
  };

  const styleDark = {
    backgroundColor: "#333",
    color: "#FFF"
  };

  // Funktion til at skifte mellem lys og mørk tema
  const toggleColor = () => {
    // Opdaterer farve-tilstanden baseret på den nuværende værdi
    setColor(prevColor => (prevColor === "light" ? "dark" : "light"));
  };

  return (
    <>  
    
    
       <Featuredheader defaultTitle="Featured" defaultText="Featured"/>
 <Featured/> 
    <Navigation/>
    

    </>
  );
}

export default Frontpage;