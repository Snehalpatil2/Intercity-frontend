import React, { useState } from "react";
import { FaUser, FaTrain } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";

export const Navbar = () => {
  const navigate = useNavigate();

  return (
    <>
      <nav className="bg-white fixed w-screen z-20 top-0 left-0 border-b border-gray-300">
        <div className="w-full flex flex-row py-4 px-5">
          <div className="mr-auto flex flex-row">
            <FaTrain className="text-4xl text-teal-800" />
            <NavLink to='/' className="text-3xl font-extrabold text-teal-600">
              IntercityTrainExpress
            </NavLink>
          </div>

          <div className="ml-auto">
            <div className="hidden md:flex md:items-center md:space-x-8">
              {["About", "Home", "My Booking", "Contact", "Help"].map(
                (item) => (
                  <NavLink
                    to={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                    key={item}
                    className="text-black hover:text-teal-800 font-semibold text-xl"
                  >
                    {item}
                  </NavLink>
                )
              )}
              <button
                onClick={() => navigate("/login")}
                className="flex items-center space-x-2 bg-gray-100 text-black px-4 py-2 rounded-full hover:bg-gray-400 transition font-bold"
              >
                <span>Sign In</span>
                <div className="w-8 h-8 flex items-center justify-center rounded-full bg-white border border-gray-300 shadow-md">
                  <FaUser className="text-black text-lg" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};
