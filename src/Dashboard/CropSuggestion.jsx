// src/components/Dashboard/CropSuggestions.jsx
import { useState } from "react";

export default function CropSuggestions() {
  const [soilType, setSoilType] = useState("");
  const [season, setSeason] = useState("");
  const [suggestions, setSuggestions] = useState(null);

  // Dummy suggestions logic
  const handleSubmit = (e) => {
    e.preventDefault();
    // For now, just show static suggestions
    setSuggestions({
      crops: ["Wheat", "Maize", "Soybean"],
      fertilizer: "NPK 20:20:20",
      pesticide: "Neem oil",
      rotation: "Rotate legumes with cereals for better yield",
    });
  };

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-6">
        Crop & Soil Suggestions
      </h1>

      {/* Form */}
      <div className="bg-white rounded-xl shadow p-6 mb-10 max-w-2xl">
        <h2 className="text-xl font-semibold text-green-700 mb-4">
          Enter Soil & Season Details
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Soil Type (e.g., Loamy, Sandy)"
              value={soilType}
              onChange={(e) => setSoilType(e.target.value)}
              className="p-2 border rounded-lg w-full focus:ring-2 focus:ring-green-400"
              required
            />
            <input
              type="text"
              placeholder="Season (e.g., Rabi, Kharif)"
              value={season}
              onChange={(e) => setSeason(e.target.value)}
              className="p-2 border rounded-lg w-full focus:ring-2 focus:ring-green-400"
              required
            />
          </div>
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-medium"
          >
            Get Suggestions
          </button>
        </form>
      </div>

      {/* Suggestions Display */}
      {suggestions && (
        <div className="bg-white rounded-xl shadow p-6 max-w-2xl">
          <h2 className="text-xl font-semibold text-green-700 mb-4">Suggestions</h2>
          <p className="text-gray-700 mb-2">
            <span className="font-semibold">Best Crops:</span> {suggestions.crops.join(", ")}
          </p>
          <p className="text-gray-700 mb-2">
            <span className="font-semibold">Recommended Fertilizer:</span> {suggestions.fertilizer}
          </p>
          <p className="text-gray-700 mb-2">
            <span className="font-semibold">Pesticide:</span> {suggestions.pesticide}
          </p>
          <p className="text-gray-700">
            <span className="font-semibold">Crop Rotation Tip:</span> {suggestions.rotation}
          </p>
        </div>
      )}
    </div>
  );
}
