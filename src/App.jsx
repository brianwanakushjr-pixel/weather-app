import { useState } from "react";

function App() {
    const [city, setCity] = useState("");
    const [weather, setWeather] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    async function fetchWeather() {
        if (!city) return;
        setLoading(true);
        setError(null);
        setWeather(null);

        try {
            const cityLower = city.toLowerCase();
            const url = `https://geocoding-api.open-meteo.com/v1/search?name=${cityLower}&count=1`;
            console.log("Fetching:", url);

            const geoRes = await fetch(url);
            const geoText = await geoRes.text();
            console.log("Geo text:", geoText);

            const geoData = JSON.parse(geoText);

            if (!geoData.results) {
                setError("City not found.");
                setLoading(false);
                return;
            }

            const { latitude, longitude, name, country } = geoData.results[0];

            const weatherRes = await fetch(
                `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`
            );
            const weatherText = await weatherRes.text();
            console.log("Weather text:", weatherText);
            const weatherData = JSON.parse(weatherText);

            setWeather({ name, country, ...weatherData.current_weather });
        } catch (err) {
            console.log("Error:", err.message);
            setError("Error: " + err.message);
        } 

        setLoading(false);
    }

    return (
        <div style={{background: "linear-gradient(135deg, #1a1a2e, #0f3460)", minHeight: "100vh", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", color: "white", fontFamily: "Arial, sans-serif"}}>
            <h1 style={{fontsize: "3rem", marginBottom: "30px"}}>Weather App</h1>
            <div>
                <input 
                  type="text"
                  placeholder="Enter a city..."
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  style={{padding: "12px 24px", borderRadius: "25px", border: "none", fontsize: "1rem", width: "250px", outline: "none"}}
                  />
                  <button
                    onClick={fetchWeather}
                    style={{padding: "12px 20px", background: "#e94560", color: "white", border: "none", borderRadius: "25px", marginLeft: "10px", fontsize: "1rem", cursor: "pointer"}}>Search</button>
            </div>
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            {weather && (
                <div style={{marginTop: "40px", background: "rgba(255,255,255,0.1)", borderRadius: "20px", padding: "30px", minWidth: "250px", textAlign: "center"}}>
                    <h2 style={{fontSize: "1.8rem", marginBottom: "15px"}}>{weather.name}, {weather.counrty}</h2>
                    <p style={{fontSize: "1.2rem", margin: "8px 0"}}>Temperature: {weather.temperature}c</p>
                    <p style={{fontSize: "1.2rem", margin: "8px 0"}}>Wind Speed: {weather.windspeed} km/h</p>
                </div>
            )}
        </div>
    );
}

export default App;
