import React, { useEffect, useState, useRef } from "react";

function CityForecast({ city, weatherData, onBack }) {
  const [forecast, setForecast] = useState(null);
  const detailsRef = useRef(null);

  useEffect(() => {
    if (!city) return;

    // Simulate fetching data
    const timer = setTimeout(() => {
      setForecast(weatherData[city] || null);
    }, 500);

    return () => clearTimeout(timer);
  }, [city, weatherData]);

  
  const scrollToDetails = () => {
    detailsRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  if (!forecast) {
    return (
      <div>
        <h2>{city}</h2>
        <p>No data found for this city.</p>
        <button onClick={onBack}>Back</button>
      </div>
    );
  }

  return (
    <div>
      <h2>{city}</h2>
      <p><strong>Summary:</strong> {forecast.summary}</p>

      <button onClick={scrollToDetails}>View Details</button>
      <button onClick={onBack} style={{ marginLeft: "10px" }}>
        Back
      </button>

      <div ref={detailsRef} style={{ marginTop: "40px" }}>
        <h3>Detailed Forecast</h3>
        <p>{forecast.details}</p>
      </div>
    </div>
  );
}

export default CityForecast;