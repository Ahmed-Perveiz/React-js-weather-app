
import React, { useState } from "react";

import "./Weathercss.css";

const Searchtitle=({Searchbox})=>{

    const[input,Setinput]=useState("");

    const SearchHandle =()=>{

        if(input.trim()!=""){
            Searchbox(input);
            Setinput("");
        }

    };

    return(

        <React.Fragment>

        <input type="text"  placeholder="Enter city name" id="inputbox" required onChange={(e)=> Setinput(e.target.value)}/>

        <button className="btn" onClick={SearchHandle}>Search</button>

       </React.Fragment>

    );

    
};

export default Searchtitle;