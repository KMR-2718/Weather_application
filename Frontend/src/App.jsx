import { useState } from "react";

function App() {
  const [city, setCity] = useState("London");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

  const getWeather = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod !== 200) {
        throw new Error(data.message);
      }

      setWeather(data);
    } catch (err) {
      setError(err.message);
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-600 via-blue-700 to-indigo-900 flex items-center justify-center p-3 sm:p-4 md:p-6">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl bg-white/10 backdrop-blur-xl rounded-2xl sm:rounded-3xl shadow-2xl border border-white/20 p-4 sm:p-6 md:p-8">

        {/* Header */}
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white text-center mb-5 sm:mb-6">
          Weather App
        </h1>

        {/* Search Section */}
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            placeholder="Enter city"
            className="flex-1 px-4 py-3 rounded-xl outline-none bg-white text-gray-800 text-sm sm:text-base"
            value={city}
            onChange={(e) => setCity(e.target.value)}
          />

          <button
            onClick={getWeather}
            className="bg-white text-blue-700 px-5 py-3 rounded-xl font-semibold hover:bg-blue-50 transition w-full sm:w-auto"
          >
            Search
          </button>
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center text-white mt-6 animate-pulse">
            Loading...
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="text-red-300 text-center mt-6 text-sm sm:text-base">
            {error}
          </div>
        )}

        {/* Weather Data */}
        {weather && !loading && (
          <div className="mt-8 text-center text-white">

            <h2 className="text-2xl sm:text-3xl font-bold">
              {weather.name}
            </h2>

            <img
              className="mx-auto w-24 h-24 sm:w-28 sm:h-28"
              src={`https://openweathermap.org/img/wn/${weather.weather[0].icon}@2x.png`}
              alt="weather"
            />

            <p className="text-base sm:text-xl capitalize mb-4">
              {weather.weather[0].description}
            </p>

            <div className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6">
              {Math.round(weather.main.temp)}°
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 sm:gap-4">

              <div className="bg-white/10 rounded-xl p-3 sm:p-4">
                <p className="text-xs sm:text-sm opacity-80">
                  Humidity
                </p>
                <p className="text-xl sm:text-2xl font-bold">
                  {weather.main.humidity}%
                </p>
              </div>

              <div className="bg-white/10 rounded-xl p-3 sm:p-4">
                <p className="text-xs sm:text-sm opacity-80">
                  Wind Speed
                </p>
                <p className="text-xl sm:text-2xl font-bold">
                  {weather.wind.speed} m/s
                </p>
              </div>

            </div>

          </div>
        )}
      </div>
    </div>
  );
}

export default App;