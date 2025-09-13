// src/components/Dashboard/Schemes.jsx
import { useState } from "react";

export default function Schemes() {
  const [schemes] = useState([
    {
      name: "Pradhan Mantri Fasal Bima Yojana",
      type: "Crop Insurance",
      steps: [
        "Register on PMFBY portal",
        "Fill crop details",
        "Pay premium",
        "Submit application",
      ],
    },
    {
      name: "Subsidy for Micro Irrigation",
      type: "Subsidy",
      steps: [
        "Apply via nearest Krishi Kendra",
        "Provide land and crop documents",
        "Receive subsidy approval",
      ],
    },
    {
      name: "Kisan Credit Card",
      type: "Loan",
      steps: [
        "Visit nearest bank branch",
        "Submit Aadhaar & land proof",
        "Get loan approved and disbursed",
      ],
    },
  ]);

  const [notifications] = useState([
    "New crop insurance scheme announced for Rabi season.",
    "Subsidy for organic farming available in select districts.",
  ]);

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-6">
        Government Schemes & Loan Info
      </h1>

      <div className="grid md:grid-cols-2 gap-6 mb-10">
        {schemes.map((scheme, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow p-6">
            <h2 className="text-xl font-semibold text-green-700 mb-2">
              {scheme.name}
            </h2>
            <p className="text-gray-700 mb-2">
              <span className="font-semibold">Type:</span> {scheme.type}
            </p>
            <p className="font-semibold text-gray-700 mb-1">Steps to Apply:</p>
            <ol className="list-decimal list-inside text-gray-600">
              {scheme.steps.map((step, i) => (
                <li key={i}>{step}</li>
              ))}
            </ol>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl shadow p-6 max-w-3xl">
        <h2 className="text-xl font-semibold text-green-700 mb-4">
          Notifications
        </h2>
        <ul className="list-disc list-inside text-gray-700">
          {notifications.map((note, idx) => (
            <li key={idx}>{note}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
