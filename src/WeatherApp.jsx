import React, { useState } from 'react'
import Searchbox from './Searchbox'
import Infobox from './Infobox'

export default function WeatherApp() {
    const [weather, setWeather]=useState({
        city:"delhi",
feels_like: 37.57,
humidity: 61,
temp: 32.08,
tempMax: 32.08,
tempMin: 32.08,
weather:"broken clouds"
    })

    let upadateInfo=(results)=>{
setWeather(results);
    } 
  return (
    <div style={{textAlign:"center",backgroundImage:"https://plus.unsplash.com/premium_photo-1677593850639-9f1e14e4524b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8d2VhdGhlciUyMGFwcHxlbnwwfHwwfHx8MA%3D%3D",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    backgroundColor: "transparent",
    width: "400px",
    height: "250px"}}>
      <h2>Jamie Weather App</h2>
      <Searchbox upadateInfo={upadateInfo}/>
      <Infobox info={weather}/>
    </div>
  )
}
