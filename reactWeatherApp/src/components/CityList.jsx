import React from "react";

function CityList({ onSelectCity }) {
  const cities = ["NewYork", "London", "Tokyo"];

  return (
    <div>
      <h2>Select a City</h2>
      <ul>
        {cities.map((city) => (
          <li
            key={city}
            style={{ cursor: "pointer", margin: "8px" }}
            onClick={() => onSelectCity(city)}
          >
            {city}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default CityList;