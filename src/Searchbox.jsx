import React, { useState } from 'react'
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SendIcon from '@mui/icons-material/Send';
import './Searchbox.css'

export default function Searchbox({upadateInfo}) {
     const [city,setCity]=useState("");
     const [error, setError]=useState(false);
    const API="https://api.openweathermap.org/data/2.5/weather"
    // const API="https://geocoding-api.open-meteo.com/v1/search?name=Berlin&count=10&language=en&format=json"

    const API_KEY="ba63f589041b14fbaaad9c92ec0c80ad";
   
    let weatherInfo=async()=>{
     try{
         let responce= await fetch(`${API}?q=${city}&appid=${API_KEY}&units=metric`);
      let jsonResponce=await responce.json();
      console.log(jsonResponce);
      let result={
        city:city,
        temp:jsonResponce.main.temp,
        tempMax:jsonResponce.main.temp_max,
        tempMin:jsonResponce.main.temp_min,
        humidity:jsonResponce.main.humidity,
        feels_ike:jsonResponce.main.feels_like,
        weather:jsonResponce.weather[0].description,
    }
    console.log(result);
    return result;
    }
     catch(err){
          throw err;
     }
  }
let handleChange=(evt)=>{
  setCity(evt.target.value);
    }

let submitHandle=async(evt)=>{
   try{
     evt.preventDefault();
    console.log(city);
    setCity("");
  let newInfo= await weatherInfo();
  upadateInfo(newInfo);
   }
catch(err){
        setError(true);
     }

}
  return (

    <div className='Searchbox'>
      
       <form onSubmit={submitHandle}>
        <TextField id="outlined-basic" label="City name" variant="outlined"
        value={city} required  onChange={handleChange}/>
        <br />
        <br />
      <Button variant="contained" type='submit' endIcon={<SendIcon />}>
        Send
      </Button>

      {error && <p style={{color:"red"}}>no such city are in our app!</p>}
       </form>
    </div>
    
  )
}
