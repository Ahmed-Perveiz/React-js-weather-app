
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

  // const [Box1,setbox1]=useState("");
  // const [Box2,setbox2]=useState("");
  // const [Box3,setbox3]=useState("");
  // const [Box4,setbox4]=useState("");
  // const [Box5,setbox5]=useState("");
  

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

// async function Fetchforecast(cityN) {
//   const fetchid = "b01c5689cd377bd637f7331711ccffe2";
//   const fetchurl = `https://api.openweathermap.org/data/2.5/forecast?q=${cityN}&appid=${fetchid}&units=metric`;

//   try {
//     const response1 = await fetch(fetchurl);
//     const data1 = await response1.json();

//     console.log(data1);

//     if (data1.cod === "200") {
//       setbox1(`${data1.list[0].main.temp}°C - ${data1.list[0].weather[0].description}`);
//       setbox2(`${data1.list[1].main.temp}°C - ${data1.list[1].weather[0].description}`);
//       setbox3(`${data1.list[2].main.temp}°C - ${data1.list[2].weather[0].description}`);
//       setbox4(`${data1.list[3].main.temp}°C - ${data1.list[3].weather[0].description}`);
//       setbox5(`${data1.list[4].main.temp}°C - ${data1.list[4].weather[0].description}`);
//     }
//   } catch (error) {
//     console.error("Forecast fetch error:", error);
//   }
// }

  return (
    <div className="mainOne">
      <Searchtitle  Searchbox={FetchWeather}/>
      <Mainone Weather={Weather} City={City} Temperature={temp} Humadity={hum} WindSpeed={wind} />

      {/* <Forecastfu
      Box1={Box1}
      Box2={Box2}
      Box3={Box3}
      Box4={Box4}
      Box5={Box5}
    /> */}
    </div>

  );
  
}

export default App;


