

import React from "react";


const Mainone=({Weather,City,Temperature,Humadity,WindSpeed})=>{

    return(

        <React.Fragment>

            <div className="mainone1">

            <h2 className="Weather1">{Weather || "Weather"}</h2>
             <h3 className="City1">{City || "Enter a city name first"}</h3>
              <h1 className="temperature">
                    {Temperature ? `${Temperature}°C` : "Temperature"}
            </h1>

            </div>

            <div className="des">

            <h3 className="humadity1">{Humadity || "Humadity"}</h3>
            <h3 className="windspeed1">{WindSpeed || "wind speed"} </h3>

            </div>

        </React.Fragment>


    );


};

export default Mainone;