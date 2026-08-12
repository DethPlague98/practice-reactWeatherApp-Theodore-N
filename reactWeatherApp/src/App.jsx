import React, { useState } from "react";
import CityList from "./components/CityList";
import CityForecast from "./components/CityForecast";
import weatherData from "./components/WeatherData";


function App() {
  const [selectedCity, setSelectedCity] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      <h1>City Weather Forecast</h1>

      {!selectedCity && (
        <CityList onSelectCity={(city) => setSelectedCity(city)} />
      )}

      {selectedCity && (
        <CityForecast
          city={selectedCity}
          weatherData={weatherData}
          onBack={() => setSelectedCity(null)}
        />
      )}
    </div>
  );
}

export default App;