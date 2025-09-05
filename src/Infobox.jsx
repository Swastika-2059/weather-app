import React from 'react'
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import './Info.css'

export default function Infobox({info}) {
const imageUrl="https://images.unsplash.com/photo-1545134969-8debd725b007?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8ZHVzdHl8ZW58MHx8MHx8fDA%3D";

const HotUrl="https://images.unsplash.com/photo-1604228741406-3faa38f4907a?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NXx8c3Vubnl8ZW58MHx8MHx8fDA%3D";
const ColdUrl="https://images.unsplash.com/photo-1519944159858-806d435dc86b?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8Y29sZHxlbnwwfHwwfHx8MA%3D%3D";
const RainyUrl="https://plus.unsplash.com/premium_photo-1675968514495-7f3be70dddd6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MXx8cmFpbm55fGVufDB8fDB8fHww";

return (
    <div className='infoCard'>
     
       <div className="CardContainer">
    <Card sx={{ maxWidth: 1000 }}>
      <CardMedia
        sx={{ height: 140 }}
        image={info.humidity > 80 ? RainyUrl:info.temp < 20 ? ColdUrl:HotUrl}
        title="green iguana"
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
         {info.city}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          <div>Temperature:{info.temp}</div>
          <div>TempMin:{info.tempMin}</div>
          <div>TempMax:{info.tempMax}</div>
          <div>Humidity:{info.humidity}</div>
           <div>FeelsLike:{info.feels_like}</div>
           <div>Weather:{info.weather}</div>
      </Typography>
      </CardContent>
       </Card>
       </div>
        
        </div>
  )
}
