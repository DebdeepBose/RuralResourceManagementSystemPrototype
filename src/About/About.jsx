// src/components/About.jsx
export default function About() {
  return (
    <section id="about" className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-green-800">
          About Our System
        </h2>
        <p className="mt-6 text-lg text-gray-600 max-w-3xl mx-auto">
          Our Rural Resource Management System is designed to streamline the way 
          communities access, share, and manage resources. From farming tools and 
          water supply to community programs and government services, everything 
          is available in one simple dashboard.
        </p>
        
        <div className="mt-10 grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-green-700">Accessible</h3>
            <p className="mt-2 text-gray-600 text-sm">
              Designed for everyone, with easy-to-use interfaces that work on 
              phones and computers.
            </p>
          </div>
          <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-green-700">Efficient</h3>
            <p className="mt-2 text-gray-600 text-sm">
              Reduce paperwork and manual processes with a digital-first solution.
            </p>
          </div>
          <div className="p-6 bg-green-50 rounded-xl shadow hover:shadow-md transition">
            <h3 className="text-xl font-semibold text-green-700">Community-Focused</h3>
            <p className="mt-2 text-gray-600 text-sm">
              Built to empower rural communities and strengthen local economies.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
