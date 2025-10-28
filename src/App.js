import React from "react";

import WeatherFormExample from "./styles/WeatherFormExample";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "20px" }}>
        Application Météo
      </h1>

      

      {/* Weather form to edit weather */}
      <WeatherFormExample />
    </div>
  );
}

export default App;
