// src/components/Dashboard/WeatherUpdates.jsx
import { useState } from "react";

export default function WeatherUpdates() {
  const [weather, setWeather] = useState(null);

  // Dummy data logic
  const handleCheckWeather = () => {
    setWeather({
      today: { temp: "32°C", condition: "Sunny", rainfall: "0 mm" },
      week: [
        { day: "Mon", temp: "33°C", condition: "Sunny" },
        { day: "Tue", temp: "30°C", condition: "Cloudy" },
        { day: "Wed", temp: "28°C", condition: "Rainy" },
        { day: "Thu", temp: "29°C", condition: "Sunny" },
        { day: "Fri", temp: "31°C", condition: "Sunny" },
        { day: "Sat", temp: "30°C", condition: "Cloudy" },
        { day: "Sun", temp: "27°C", condition: "Rainy" },
      ],
      alerts: ["Rain expected on Wednesday", "Irrigation recommended on Thursday"],
    });
  };

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-6">
        Weather Updates & Alerts
      </h1>

      <div className="bg-white rounded-xl shadow p-6 max-w-3xl mb-10">
        <h2 className="text-xl font-semibold text-green-700 mb-4">Check Weather</h2>
        <button
          onClick={handleCheckWeather}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-medium"
        >
          Get Latest Weather
        </button>
      </div>

      {weather && (
        <>
          {/* Today's Weather */}
          <div className="bg-white rounded-xl shadow p-6 max-w-3xl mb-6">
            <h2 className="text-xl font-semibold text-green-700 mb-4">Today's Weather</h2>
            <p className="text-gray-700">Temperature: {weather.today.temp}</p>
            <p className="text-gray-700">Condition: {weather.today.condition}</p>
            <p className="text-gray-700">Rainfall: {weather.today.rainfall}</p>
          </div>

          {/* Weekly Forecast */}
          <div className="bg-white rounded-xl shadow p-6 max-w-3xl mb-6">
            <h2 className="text-xl font-semibold text-green-700 mb-4">Weekly Forecast</h2>
            <div className="grid grid-cols-3 md:grid-cols-7 gap-4">
              {weather.week.map((day, idx) => (
                <div
                  key={idx}
                  className="bg-green-50 p-4 rounded-lg text-center shadow"
                >
                  <p className="font-semibold">{day.day}</p>
                  <p>{day.temp}</p>
                  <p className="text-sm">{day.condition}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Alerts */}
          <div className="bg-white rounded-xl shadow p-6 max-w-3xl">
            <h2 className="text-xl font-semibold text-green-700 mb-4">Alerts</h2>
            <ul className="list-disc list-inside text-gray-700">
              {weather.alerts.map((alert, idx) => (
                <li key={idx}>{alert}</li>
              ))}
            </ul>
          </div>
        </>
      )}
    </div>
  );
}
