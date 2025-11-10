import { useState } from "react";

export default function WeatherObjects() {
  const [weather, setWeather] = useState({
    city: "Tunis",
    temperature: 25,
    condition: "🌞Ensoleillé",
  });

  const updateTemperature = () => {
    setWeather((prev) => ({
      ...prev,
      temperature: Number(prev.temperature) + 1, // conversion en nombre
    }));
  };

  const changeCity = () => {
    setWeather((prev) => ({
      ...prev,
      city: prev.city === "Tunis" ? "Sfax" : "Tunis",
    }));
  };

  const toggleCondition = () => {
    setWeather((prev) => ({
      ...prev,
      condition:
        prev.condition === "🌞Ensoleillé" ? "❄️Nuageux" : "🌞Ensoleillé",
    }));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Météo actuelle</h2>
      <p>Ville: {weather.city}</p>
      <p>Température: {weather.temperature}°C</p>
      <p>Condition: {weather.condition}</p>

      <button onClick={updateTemperature}>🌡️ Augmenter la température</button>
      <button onClick={changeCity}>🏙️ Changer la ville</button>
      <button onClick={toggleCondition}>😊 Changer la condition</button>
    </div>
  );
}
