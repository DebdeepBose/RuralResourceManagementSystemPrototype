// src/components/Footer.jsx
export default function Footer() {
  return (
    <footer className="bg-green-800 text-green-100 py-10">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">
        
        {/* Brand / Logo */}
        <div>
          <h3 className="text-xl font-bold text-white">Rural Resource</h3>
          <p className="mt-2 text-sm text-green-200">
            Empowering rural communities with modern solutions.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-semibold text-white">Quick Links</h4>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href="#about" className="hover:underline">About</a></li>
            <li><a href="#services" className="hover:underline">Services</a></li>
            <li><a href="#dashboard" className="hover:underline">Dashboard</a></li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-semibold text-white">Contact</h4>
          <p className="mt-3 text-sm">Email: support@ruralresource.org</p>
          <p className="text-sm">Phone: +91-9876543210</p>
        </div>
      </div>

      {/* Bottom */}
      <div className="mt-10 text-center text-sm text-green-300 border-t border-green-700 pt-4">
        © {new Date().getFullYear()} Rural Resource Management. All rights reserved.
      </div>
    </footer>
  );
}
