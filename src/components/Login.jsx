import React from "react";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc"; // Import Google Icon

function Login() {
  const navigate = useNavigate();

  return (
    <>
      <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-sm relative mb-36">
        <div className="flex justify-between items-center border-b pb-3">
          <h3 className="text-xl font-semibold text-gray-900">
            Sign in to our platform
          </h3>
          <button
            onClick={() => navigate("/")}
            className="text-gray-400 hover:bg-gray-200 rounded-full p-2"
          >
            ✖
          </button>
        </div>

        {/* Google Sign-in Button */}
        <div className="py-4">
          <button
            className="w-full flex items-center justify-center border border-gray-300 rounded-lg py-2 text-gray-700 hover:bg-gray-100"
            onClick={() => alert("Google Sign-In Coming Soon!")} // Replace with Google Auth
          >
            <FcGoogle className="text-2xl mr-2" /> {/* Google Icon */}
            Sign in with Google
          </button>

          <div className="text-center text-gray-500 my-3">or</div>

          {/* Login Form */}
          <form className="space-y-4">
            <div>
              <label
                htmlFor="email"
                className="block text-sm font-medium text-gray-900"
              >
                Your email
              </label>
              <input
                type="email"
                id="email"
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="name@company.com"
                required
              />
            </div>
            <div>
              <label
                htmlFor="password"
                className="block text-sm font-medium text-gray-900"
              >
                Your password
              </label>
              <input
                type="password"
                id="password"
                className="w-full border border-gray-300 rounded-lg p-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="••••••••"
                required
              />
            </div>

            <div className="flex justify-between text-sm">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="rounded-sm" />
                <span>Remember me</span>
              </label>
              <a href="#" className="text-blue-600 hover:underline">
                Lost Password?
              </a>
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-blue-700 text-white py-2 rounded-lg hover:bg-blue-800"
            >
              Login to your account
            </button>

            <p className="text-sm text-center">
              Not registered?{" "}
              <a href="#" className="text-blue-600 hover:underline">
                Create account
              </a>
            </p>
          </form>
        </div>
      </div>
    </>
  );
}

export default Login;
