// src/components/Dashboard/KnowledgeHub.jsx
import { useState } from "react";

export default function KnowledgeHub() {
  const [resources] = useState([
    {
      title: "Organic Farming Techniques",
      type: "Article",
      description: "Learn the methods of growing crops without chemicals.",
      link: "#",
    },
    {
      title: "Pest Control Tips",
      type: "Video",
      description: "Watch videos on controlling common pests naturally.",
      link: "#",
    },
    {
      title: "Success Story: Farmer Ramesh",
      type: "Article",
      description: "How Ramesh increased wheat yield using crop rotation.",
      link: "#",
    },
    {
      title: "Soil Health Management",
      type: "Guide",
      description: "Step-by-step guide to maintain fertile soil.",
      link: "#",
    },
  ]);

  return (
    <div className="min-h-screen bg-green-50 p-6">
      <h1 className="text-3xl font-bold text-green-800 mb-6">
        Knowledge Hub
      </h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {resources.map((res, idx) => (
          <div key={idx} className="bg-white rounded-xl shadow p-6 flex flex-col">
            <h2 className="text-xl font-semibold text-green-700 mb-2">{res.title}</h2>
            <p className="text-gray-700 mb-4">
              <span className="font-semibold">{res.type}:</span> {res.description}
            </p>
            <a
              href={res.link}
              className="mt-auto text-green-600 font-medium hover:underline text-sm"
            >
              Read / Watch →
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
