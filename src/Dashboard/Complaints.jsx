// src/components/Dashboard/Complaints.jsx
import { useState } from "react";

export default function Complaints() {
  const [complaints, setComplaints] = useState([]);
  const [form, setForm] = useState({
    type: "",
    description: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setComplaints([...complaints, { ...form, status: "Pending" }]);
    setForm({ type: "", description: "" });
  };

  const helplines = [
    { name: "Krishi Helpline", number: "1800-180-1551" },
    { name: "State Agriculture Dept", number: "1800-123-456" },
  ];

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-6">
        Complaint & Support System
      </h1>

      {/* Complaint Form */}
      <div className="bg-white rounded-xl shadow p-6 mb-10 max-w-2xl">
        <h2 className="text-xl font-semibold text-green-700 mb-4">
          Raise a Complaint
        </h2>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <input
            type="text"
            name="type"
            placeholder="Complaint Type (e.g., Electricity, Seeds)"
            value={form.type}
            onChange={handleChange}
            className="p-2 border rounded-lg w-full focus:ring-2 focus:ring-green-400"
            required
          />
          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="p-2 border rounded-lg w-full focus:ring-2 focus:ring-green-400"
            rows={3}
            required
          ></textarea>
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition font-medium"
          >
            Submit Complaint
          </button>
        </form>
      </div>

      {/* Complaints Table */}
      <div className="bg-white rounded-xl shadow p-6 mb-10 max-w-3xl overflow-x-auto">
        <h2 className="text-xl font-semibold text-green-700 mb-4">
          Complaint Records
        </h2>
        {complaints.length === 0 ? (
          <p className="text-gray-600">No complaints submitted yet.</p>
        ) : (
          <table className="w-full table-auto border-collapse">
            <thead>
              <tr className="bg-green-100">
                <th className="border px-4 py-2 text-left">Type</th>
                <th className="border px-4 py-2 text-left">Description</th>
                <th className="border px-4 py-2 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {complaints.map((c, idx) => (
                <tr key={idx} className="hover:bg-green-50">
                  <td className="border px-4 py-2">{c.type}</td>
                  <td className="border px-4 py-2">{c.description}</td>
                  <td className="border px-4 py-2">{c.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* Helpline Numbers */}
      <div className="bg-white rounded-xl shadow p-6 max-w-3xl">
        <h2 className="text-xl font-semibold text-green-700 mb-4">
          Helpline Numbers
        </h2>
        <ul className="list-disc list-inside text-gray-700">
          {helplines.map((h, idx) => (
            <li key={idx}>
              {h.name}: {h.number}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
