import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import { useState } from "react";
import "./serachBox.css";

function SearchBox({setWeather}) {
  let [city, setCity] = useState("");
  let [error , setError] = useState(false);


  const API_URL = "https://api.openweathermap.org/data/2.5/weather";
  const API_KEY = "12cce432411184053df5392685d13960";


  async function weatherCall(){
try {
    
      let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
      let jsonResponse = await response.json();
      console.log("insideweathercall : " ,jsonResponse);
      let result = {
        CityName: city,
        temp: jsonResponse.main.temp,
        tempMin: jsonResponse.main.temp_min,
        humidity: jsonResponse.main.temp_max,
        feelsLike: jsonResponse.main.feels_like,
        weather: jsonResponse.weather[0].description,
      }
      console.log(result);
      setWeather(result);

  
} catch(error){
   setError(true)

}
}
  

  
  let handleChange = (e) => {
    setCity(e.target.value);
    // console.log(city);
  };

   let handleSubmit = (e) => {
  // try {
   
    event.preventDefault();
    console.log("inside handleSubmit", city);
    weatherCall()
    setCity("");
  
  // } catch (error) {
  //   setError(true);
  // }
  };

  

  return (
    <div className="serchBox">
      <form onSubmit={handleSubmit}>

        <TextField
          id="outlined-basic"
          label="city name"
          variant="outlined"
          required
          value={city}
          onChange={handleChange}
        />
        <br /> <br />
        <Button variant="contained" type="submit">
          Submit
        </Button>
      </form>
      {error && <p style={{color: "red"}}>No such place exists!</p>}
    </div>
  );
}

export default SearchBox;
