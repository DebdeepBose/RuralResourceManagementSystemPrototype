// src/components/AuthPage.jsx
import { useState } from "react";

export default function AuthPage() {
  const [isRegister, setIsRegister] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-8">
        {/* Title */}
        <h2 className="text-2xl font-bold text-green-700 text-center mb-6">
          {isRegister ? "Register" : "Login"}
        </h2>

        {/* Form */}
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Phone Number
            </label>
            <input
              type="tel"
              placeholder="Enter phone number"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
          </div>

          <div className="text-center text-gray-500">or</div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Aadhaar ID
            </label>
            <input
              type="text"
              placeholder="Enter Aadhaar ID"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition font-medium"
          >
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        {/* Toggle */}
        <p className="text-center text-sm text-gray-600 mt-6">
          {isRegister ? (
            <>
              Already have an account?{" "}
              <a
                href="#"
                className="text-green-700 font-semibold"
                onClick={(e) => {
                  e.preventDefault();
                  setIsRegister(false);
                }}
              >
                Login
              </a>
            </>
          ) : (
            <>
              Don’t have an account?{" "}
              <a
                href="#"
                className="text-green-700 font-semibold"
                onClick={(e) => {
                  e.preventDefault();
                  setIsRegister(true);
                }}
              >
                Register
              </a>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
