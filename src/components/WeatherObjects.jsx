import { useState } from "react";
import styles from "../styles/useState.module.css";

export default function WeatherObjects() {
  const [weather, setWeather] = useState({
    city: "Tunis",
    temperature: 25,
    condition: "🌞Ensoleillé",
  });

  const updateTemperature = () => {
    setWeather((prevWeather) => ({
      ...prevWeather,
      temperature: prevWeather.temperature + 1,
    }));
  };

  const changeCity = () => {
    setWeather((prevWeather) => ({
      ...prevWeather,
      city: prevWeather.city === "Tunis" ? "Sfax" : "Tunis",
    }));
  };

  const toggleCondition = () => {
    setWeather((prevWeather) => ({
      ...prevWeather,
      condition:
        prevWeather.condition === "🌞Ensoleillé" ? "❄️Nuageux" : "🌧️Raining",
       
    }));
  };

  return (
    <div style={{ textAlign: "center", marginTop: "40px" }}>
      <h2>Météo actuelle</h2>
      <p>Ville: {weather.city}</p>
      <p>Température: {weather.temperature}°C</p>
      <p>Condition: {weather.condition}</p>
      <button className={styles.btnStyle} onClick={updateTemperature}>
       🌡️Augmenter la température
      </button>
      <button className={styles.btnStyle} onClick={changeCity}>
        🏙️Changer la ville
      </button>
      <button className={styles.btnStyle} onClick={toggleCondition}>
       😊 Changer la condition
      </button>
    </div>
  );
}
