// src/components/Dashboard/MarketInfo.jsx
import { useState } from "react";

export default function MarketInfo() {
  const [marketData, setMarketData] = useState(null);

  const handleFetchData = () => {
    // Dummy data
    setMarketData([
      { crop: "Wheat", mandi: "Mandi A", price: "₹2000/quintal" },
      { crop: "Wheat", mandi: "Mandi B", price: "₹2100/quintal" },
      { crop: "Maize", mandi: "Mandi A", price: "₹1800/quintal" },
      { crop: "Maize", mandi: "Mandi B", price: "₹1850/quintal" },
      { crop: "Soybean", mandi: "Mandi A", price: "₹2200/quintal" },
      { crop: "Soybean", mandi: "Mandi B", price: "₹2250/quintal" },
    ]);
  };

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-6">
        Market & Price Info
      </h1>

      <div className="bg-white rounded-xl shadow p-6 mb-10 max-w-3xl">
        <h2 className="text-xl font-semibold text-green-700 mb-4">
          Fetch Latest Mandi Prices
        </h2>
        <button
          onClick={handleFetchData}
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-medium"
        >
          Get Prices
        </button>
      </div>

      {marketData && (
        <div className="bg-white rounded-xl shadow p-6 max-w-3xl overflow-x-auto">
          <h2 className="text-xl font-semibold text-green-700 mb-4">
            Crop Prices
          </h2>
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-green-100">
                <th className="border px-4 py-2 text-left">Crop</th>
                <th className="border px-4 py-2 text-left">Mandi</th>
                <th className="border px-4 py-2 text-left">Price</th>
                <th className="border px-4 py-2 text-left">Connect</th>
              </tr>
            </thead>
            <tbody>
              {marketData.map((item, idx) => (
                <tr key={idx} className="hover:bg-green-50">
                  <td className="border px-4 py-2">{item.crop}</td>
                  <td className="border px-4 py-2">{item.mandi}</td>
                  <td className="border px-4 py-2">{item.price}</td>
                  <td className="border px-4 py-2">
                    <button className="bg-green-600 text-white px-3 py-1 rounded-lg hover:bg-green-700 transition text-sm">
                      Connect
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
