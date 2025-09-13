import { Link } from "react-router-dom";
export default function Hero() {
  return (
    <section className="bg-green-50">
      <div className="max-w-7xl mx-auto px-6 py-20 grid md:grid-cols-2 items-center gap-10">
        
        {/* Left Text Section */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-green-800 leading-tight">
            Empowering Rural Communities
          </h1>
          <p className="mt-6 text-lg text-gray-600">
            A simple, modern resource management system designed to connect 
            farmers, villagers, and administrators with the tools they need.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#about"
              className="bg-green-600 text-white px-6 py-3 rounded-lg shadow hover:bg-green-700 transition"
            >
              Learn More
            </a>
            <Link to="/dashboard"
              className="border border-green-600 text-green-700 px-6 py-3 rounded-lg hover:bg-green-100 transition"
            >
              Go to Dashboard
            </Link>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="flex justify-center">
          <img
            src="https://cdn-icons-png.flaticon.com/512/3105/3105807.png"
            alt="Rural illustration"
            className="w-80 h-auto"
          />
        </div>
      </div>
    </section>
  );
}
