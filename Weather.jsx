import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

function Weather() {
    let [weather, setWeather] = useState({
        CityName: "Delhi",
        feelsLike: 14.75,
        humidity: 15.05,
        temp: 15.05,
        tempMin: 15.05,
        weather: "mist",
    });

  return (
    <div>
         <h3 style={{ color: "black" , textAlign: "center"}}>Search for the weather</h3>
        <SearchBox setWeather={setWeather} />
        <InfoBox info={weather} />

    </div>


    
  )
}

export default Weather