

let cityName=document.querySelector(".weather_city");
let dateTime=document.querySelector(".weather_date_time");
let w_forecast=document.querySelector(".weather_forecast");
let w_icon=document.querySelector(".weather_icon");
let w_temperature=document.querySelector(".weather_temperature");
let w_minTem=document.querySelector(".weather_min");
let w_maxTem=document.querySelector(".weather_max");
let w_feelsLike=document.querySelector(".weather_feelsLike");
let w_humidity=document.querySelector(".weather_humidity");
let w_wind=document.querySelector(".weather_windSpeed");
let w_pressure=document.querySelector(".weather_pressure");

const API_KEY='db6319d3bbea6445e0c278f316efb40c';
const BASE_URL='https://api.openweathermap.org/data/2.5/weather';

const getDateTime=(dt)=>{
  const date=new Date(dt*1000);
  const options={
    weekday:"long",
    year:"numeric",
    month:"long",
    day:"numeric",
    hour:"numeric",
    minute:"numeric",
  };
  const formatter=new Intl.DateTimeFormat('en-US',options);
  return formatter.format(date);
}
let city="Piduguralla"; 

let citySearch=document.querySelector(".weather_search");
citySearch.addEventListener("submit",(e)=>{

  e.preventDefault();
 let cityname=document.querySelector("#city_name").value;
 city=cityname.trim();
  if(city){
    getWeatherData(city);
    cityname.value=""; // Clear the input field after submission
  } else {
    alert("Please enter a valid city name.");
  }
});

const getCountryName=(code)=>{
  const regionNamesInEnglish=new Intl.DisplayNames([code],{type: 'region'})
  return regionNamesInEnglish.of(code);
}

async function getWeatherData(city) {
 const weatherUrl=`${BASE_URL}?q=${city}&appid=${API_KEY}`;

  try{
    const res=await fetch(weatherUrl);
    const data=await res.json();
    const {main,name,weather,wind,sys,dt}=data;
    cityName.innerHTML=`${name}, ${getCountryName(sys.country)}`;
    dateTime.innerHTML=getDateTime(dt);

    w_temperature.innerHTML=`${main.temp}&#176`;
    w_minTem.innerHTML=`Min: ${main.temp_min.toFixed()}&#176`;
    w_maxTem.innerHTML=`Max: ${main.temp_max.toFixed()}&#176`;
    w_forecast.innerHTML=weather[0].main;
   w_icon.innerHTML = `<img src="https://openweathermap.org/img/wn/${weather[0].icon}@4x.png" alt="${weather[0].description}">`;
    w_icon.alt=weather[0].description;

    w_feelsLike.innerHTML=`${main.feels_like.toFixed()}&#176`;
    w_humidity.innerHTML=`${main.humidity}%`;
   w_wind.innerHTML=`${wind.speed} m/s`;
    w_pressure.innerHTML=`${main.pressure} hPa`;

  }catch(error) {
    console.error('Error fetching weather data:', error);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  getWeatherData(city);
});

