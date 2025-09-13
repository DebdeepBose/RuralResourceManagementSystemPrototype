
import { Link } from "react-router-dom";
import {
  User,
  Sprout,
  CloudSun,
  ShoppingCart,
  Landmark,
  BookOpen,
  PhoneCall,
  Users,
} from "lucide-react";

export default function Dashboard() {
  const modules = [
    {
      icon: <User className="w-8 h-8 text-green-600" />,
      title: "Farmer Profile & Land Records",
      desc: "Manage farmer details, land size, soil type, and crops grown.",
      route: "/dashboard/farmer",
    },
    {
      icon: <Sprout className="w-8 h-8 text-green-600" />,
      title: "Crop & Soil Suggestions",
      desc: "Get crop recommendations, fertilizers, and crop rotation tips.",
      route: "/dashboard/crops",
    },
    {
      icon: <CloudSun className="w-8 h-8 text-green-600" />,
      title: "Weather Updates & Alerts",
      desc: "Check forecasts, rainfall alerts, and irrigation reminders.",
      route: "/dashboard/weather",
    },
    {
      icon: <ShoppingCart className="w-8 h-8 text-green-600" />,
      title: "Market & Price Info",
      desc: "Compare mandi prices and connect directly with buyers.",
      route: "/dashboard/market",
    },
    {
      icon: <Landmark className="w-8 h-8 text-green-600" />,
      title: "Government Schemes & Loan Info",
      desc: "View subsidies, insurance, and apply for loan options.",
      route: "/dashboard/schemes",
    },
    {
      icon: <BookOpen className="w-8 h-8 text-green-600" />,
      title: "Knowledge Hub",
      desc: "Access guides, videos, and farming success stories.",
      route: "/dashboard/knowledge",
    },
    {
      icon: <PhoneCall className="w-8 h-8 text-green-600" />,
      title: "Complaint & Support System",
      desc: "Raise issues, track complaints, and get helpline numbers.",
      route: "/dashboard/complaints",
    },
    {
      icon: <Users className="w-8 h-8 text-green-600" />,
      title: "Community / Discussion Forum",
      desc: "Ask questions, share experiences, and connect locally.",
      route: "/dashboard/forum",
    },
  ];

  return (
    <section className="min-h-screen bg-green-50 py-16 px-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl md:text-4xl font-bold text-green-800 mb-12 text-center">
          Farmer Dashboard
        </h1>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {modules.map((module, idx) => (
            <Link
              key={idx}
              to={module.route}
              className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition flex flex-col"
            >
              <div>{module.icon}</div>
              <h3 className="mt-4 text-lg font-semibold text-green-700">
                {module.title}
              </h3>
              <p className="mt-2 text-sm text-gray-600">{module.desc}</p>
              <span className="mt-auto text-green-600 font-medium hover:underline text-sm pt-4">
                Open →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
