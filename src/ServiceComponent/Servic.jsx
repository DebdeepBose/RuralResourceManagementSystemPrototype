// src/components/Services.jsx
import { Leaf, Droplet, Users, FileText } from "lucide-react";

export default function Services() {
  const services = [
    {
      icon: <Leaf className="w-10 h-10 text-green-600" />,
      title: "Resource Tracking",
      desc: "Monitor availability of farming tools, seeds, and other essential resources.",
    },
    {
      icon: <Droplet className="w-10 h-10 text-green-600" />,
      title: "Water Management",
      desc: "Keep track of water supply, irrigation systems, and usage efficiency.",
    },
    {
      icon: <Users className="w-10 h-10 text-green-600" />,
      title: "Community Programs",
      desc: "Access local events, workshops, and development programs.",
    },
    {
      icon: <FileText className="w-10 h-10 text-green-600" />,
      title: "Government Schemes",
      desc: "Stay updated with subsidies, welfare schemes, and documentation.",
    },
  ];

  return (
    <section id="services" className="bg-green-50 py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-green-800">
          Our Services
        </h2>
        <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
          Explore the key features designed to simplify resource management and
          empower rural communities.
        </p>

        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <div
              key={idx}
              className="p-6 bg-white rounded-xl shadow hover:shadow-md transition flex flex-col items-center text-center"
            >
              {service.icon}
              <h3 className="mt-4 text-xl font-semibold text-green-700">
                {service.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600">{service.desc}</p>
              <a
                href="#dashboard"
                className="mt-4 text-green-600 font-medium hover:underline"
              >
                Learn More →
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
