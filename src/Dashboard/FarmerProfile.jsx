// src/components/Dashboard/FarmerProfile.jsx
import { useState } from "react";

export default function FarmerProfile() {
  const [farmers, setFarmers] = useState([]);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    aadhaar: "",
    landSize: "",
    soilType: "",
    crops: "",
  });

  // Handle form input change
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    setFarmers([...farmers, form]);
    setForm({
      name: "",
      phone: "",
      aadhaar: "",
      landSize: "",
      soilType: "",
      crops: "",
    });
  };

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-6">
        Farmer Profile & Land Records
      </h1>

      {/* Form */}
      <div className="bg-white rounded-xl shadow p-6 mb-10 max-w-2xl">
        <h2 className="text-xl font-semibold text-green-700 mb-4">Add Farmer Details</h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="grid md:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Farmer Name"
              value={form.name}
              onChange={handleChange}
              className="p-2 border rounded-lg w-full focus:ring-2 focus:ring-green-400"
              required
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="p-2 border rounded-lg w-full focus:ring-2 focus:ring-green-400"
            />
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <input
              type="text"
              name="aadhaar"
              placeholder="Aadhaar ID"
              value={form.aadhaar}
              onChange={handleChange}
              className="p-2 border rounded-lg w-full focus:ring-2 focus:ring-green-400"
            />
            <input
              type="text"
              name="landSize"
              placeholder="Land Size (acres)"
              value={form.landSize}
              onChange={handleChange}
              className="p-2 border rounded-lg w-full focus:ring-2 focus:ring-green-400"
            />
            <input
              type="text"
              name="soilType"
              placeholder="Soil Type"
              value={form.soilType}
              onChange={handleChange}
              className="p-2 border rounded-lg w-full focus:ring-2 focus:ring-green-400"
            />
          </div>
          <input
            type="text"
            name="crops"
            placeholder="Crops Grown (comma separated)"
            value={form.crops}
            onChange={handleChange}
            className="p-2 border rounded-lg w-full focus:ring-2 focus:ring-green-400"
          />
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-medium"
          >
            Add Farmer
          </button>
        </form>
      </div>

      {/* Farmer Table */}
      <div className="overflow-x-auto bg-white rounded-xl shadow p-6">
        <h2 className="text-xl font-semibold text-green-700 mb-4">Farmer Records</h2>
        {farmers.length === 0 ? (
          <p className="text-gray-600">No farmer records added yet.</p>
        ) : (
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-green-100">
                <th className="border px-4 py-2 text-left">Name</th>
                <th className="border px-4 py-2 text-left">Phone</th>
                <th className="border px-4 py-2 text-left">Aadhaar</th>
                <th className="border px-4 py-2 text-left">Land Size</th>
                <th className="border px-4 py-2 text-left">Soil Type</th>
                <th className="border px-4 py-2 text-left">Crops Grown</th>
              </tr>
            </thead>
            <tbody>
              {farmers.map((f, idx) => (
                <tr key={idx} className="hover:bg-green-50">
                  <td className="border px-4 py-2">{f.name}</td>
                  <td className="border px-4 py-2">{f.phone}</td>
                  <td className="border px-4 py-2">{f.aadhaar}</td>
                  <td className="border px-4 py-2">{f.landSize}</td>
                  <td className="border px-4 py-2">{f.soilType}</td>
                  <td className="border px-4 py-2">{f.crops}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
