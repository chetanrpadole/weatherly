import { useState } from "react";
import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";

export default function Weather(){
    const [weatherInfo, setWeatherInfo]= useState({
        city: "Delhi",
        feelsLike: 11.3,
        humidity: 76,
        temp: 12.05,
        tempMax: 12.05,
        tempMin: 12.05,
        weather: "mist"
    })

    let UpdateInfo = (newInfo) =>{
        setWeatherInfo(newInfo)
    }
    return(
        <div style={{textAlign: "center"}}>
            <h2>Weather App By Chetan</h2>
            <SearchBox UpdateInfo={UpdateInfo}/>
            <InfoBox Info={weatherInfo}/>
        </div>
    )
}