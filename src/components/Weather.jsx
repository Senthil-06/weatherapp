import './Weather.css'
import {useState,useEffect} from 'react'
import search_icon from '../assets/search.png'
import humidity_icon from '../assets/humidity.png'
import wind_icon from '../assets/wind.png'
const Weather = ()=>{
    
    const [input,setInput] = useState("")
    const [citydata, setCityData] = useState({
        humidity: null,
        temperature: null,
        windspeed: null,
        location: "",
        icon: ""
        });

    const search = async(city)=>{

        try{

            const response= await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`)
            if (!response.ok) {
                console.log(data.message);
                return;
            }

            const data= await response.json()
            console.log(data)

            setCityData({
                humidity: data.main.humidity,
                temperature: data.main.temp,
                windspeed: data.wind.speed,
                location: data.name,
                icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`

            })
        }
        catch(error){
            console.log("Error")
        }

    }

   useEffect(()=>{search("London")},[])
    const handlesubmit = (e)=>{

        e.preventDefault()

        if(input.trim()){
            search(input);
        }
        setInput("");
    }



    return(
        <div className="weather">
            <form className="search-bar" onSubmit={handlesubmit}>
                <input type="text" onChange={(e)=>setInput(e.target.value)} placeholder="Enter a city name" value={input} className="Search"/>
                <button className="search-btn" type="submit">
                    <img src={search_icon} alt="Search" />
                </button>
            </form>
            <img src={citydata.icon} alt="weather_icon" className="weather-icon"/>
            <p className="temperature">{citydata.temperature}°C</p>
            <p className="location">{citydata.location}</p>
            <div className="weather-data">
                <div className="col">
                    <img src={humidity_icon} alt=""/>
                    <div>
                        <p>{citydata.humidity}%</p>
                        <span>Humidity</span>
                    </div>
                </div>
                <div className="col">
                    <img src={wind_icon} alt=""/>
                    <div>
                        <p>{citydata.windspeed} Km/h</p>
                        <span>Wind Speed</span>
                    </div>
                </div>
            </div>


        </div>
    )
}

export default Weather