// src/components/Navbar.jsx
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-green-200 shadow z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo / Brand */}
        <Link to="/" className="text-2xl font-bold text-green-700">
          Rural Resource
        </Link>

        {/* Links */}
        <ul className="hidden md:flex gap-8 text-gray-700 font-medium">
          <li>
            <Link to="/" className="hover:text-green-600">
              Home
            </Link>
          </li>
          <li>
            <a href="#about" className="hover:text-green-600">
              About
            </a>
          </li>
          <li>
            <a href="#services" className="hover:text-green-600">
              Services
            </a>
          </li>
          <li>
            <Link to="/dashboard" className="hover:text-green-600">
              Dashboard
            </Link>
          </li>
        </ul>

        {/* Login/Register */}
        <Link
          to="/auth"
          className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition text-sm font-medium"
        >
          Login
        </Link>
      </div>
    </nav>
  );
}
