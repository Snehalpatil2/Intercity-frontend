import React, { useState } from "react";
import { GrUserManager } from "react-icons/gr";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";
import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";

function NoOfPassengers({ passengers, onPassengerChange }) {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleChange = (type, value) => {
    const newPassengers = {
      ...passengers,
      [type]: Math.max(0, passengers[type] + value),
    };
    onPassengerChange(newPassengers);
  };

  return (
    <div className="relative w-full">
      <button
        onClick={() => setIsModalOpen(!isModalOpen)}
        className="w-full flex items-center justify-between px-4 py-4 border-2 border-gray-500 rounded bg-gray-200 text-black font-bold hover:border-blue-900"
      >
        <GrUserManager className="text-2xl text-gray-900" />

        <span className="flex-1 text-center">
          {passengers.adult} Adult
          {passengers.youth > 0 ? `, ${passengers.youth} Youth` : ""}
          {passengers.senior > 0 ? `, ${passengers.senior} Senior` : ""}
        </span>

        <MdKeyboardDoubleArrowRight className="text-gray-900 text-2xl" />
      </button>

      {isModalOpen && (
        <div className="absolute left-[-430px] -top-35 w-100  bg-white p-6 rounded-lg shadow-xl border border-gray-300 z-20">
          <span className="flex items-center space-x-1 text-sm gap-1 mb-3">
            <NavLink
              to="/login"
              className="font-semibold text-blue-700 hover:underline"
            >
              Sign in
            </NavLink>
            <span className="text-gray-600">for your saved passengers</span>
          </span>

          <div className="flex justify-between items-center mb-5">
            <h3 className="text-lg font-bold">Select Passengers</h3>
            <button
              onClick={() => setIsModalOpen(false)}
              className="text-gray-600 hover:text-red-500 text-xl"
            >
              ❌
            </button>
          </div>

          {["adult", "youth", "senior"].map((type) => {
            const labels = {
              adult: "Adults (26-60)",
              youth: "Youth (0-25)",
              senior: "Seniors (60+)",
            };

            return (
              <div
                key={type}
                className="flex justify-between items-center p-3 border-b"
              >
                <span className="text-gray-700">{labels[type]}</span>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => handleChange(type, -1)}
                    className="px-3 py-1 bg-gray-300 text-gray-900 rounded"
                  >
                    -
                  </button>
                  <span className="text-lg font-bold">{passengers[type]}</span>
                  <button
                    onClick={() => handleChange(type, 1)}
                    className="px-3 py-1 bg-gray-300 text-gray-900 rounded"
                  >
                    +
                  </button>
                </div>
              </div>
            );
          })}

          <button
            onClick={() => setIsModalOpen(false)}
            className="w-full mt-4 bg-blue-500 text-white py-2 rounded-lg"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
}

export default NoOfPassengers;
