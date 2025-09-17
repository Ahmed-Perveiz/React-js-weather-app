
import React,{useState,useEffect} from "react";

import Searchtitle from "./Weather-component/Searchbox12";
import Mainone from "./Weather-component/Maincontend12";

import "./App.css";
import "./Weather-component/Weathercss.css";




function App() {

  const [Weather,setweather]=useState("");
  const [City,setcity]=useState("");
  const [temp,settemp]=useState("");
  const [hum,sethumadit]=useState("");
  const [wind,setwind]=useState("");

 
  

async function FetchWeather(Cityname) {

  setcity(Cityname);

  const urlid="b01c5689cd377bd637f7331711ccffe2";

  const urlW=(`https://api.openweathermap.org/data/2.5/weather?q=${Cityname}&appid=${urlid}&units=metric`);

  try{

    const response=await fetch(urlW);
    const data=await response.json();
    console.log(data);


    if(data.cod===200){
      setweather(data.weather[0].description);
      settemp(Math.round(data.main.temp));
      sethumadit(`${data.main.humidity}%`);
      setwind(`${data.wind.speed} km/s`);
    }
    else{
      alert("Enter correct city");
    }
  }catch(error){
    alert("enter correct city");
  }

  
};



  return (
    <div className="mainOne">
      <Searchtitle  Searchbox={FetchWeather}/>
      <Mainone Weather={Weather} City={City} Temperature={temp} Humadity={hum} WindSpeed={wind}/>
    </div>

  );
  
}

export default App;


