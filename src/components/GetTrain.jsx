import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import TrainDetails from "./TrainDetails";

const GetTrain = (props) => {
  const navigate = useNavigate();
  const availableSeats = {};
  const { passengers, tripData, stationData, trains } = props;
  const [availableSeatTypes, setAvailableSeatTypes] = useState(null);

  const trainType = ["Other", "Special", "Special Tatkal"];

  return (
    <div className="absolute min-w-[80%] right-5 left-5 lg:right-40 lg:left-40 top-30 bg-gray-100 p-6 rounded-3xl">
      {/* Ticket Header */}
      <div className="w-full bg-white flex flex-row rounded-2xl shadow-lg border border-gray-300 overflow-hidden mb-6">
        <div className="w-1/4 bg-gradient-to-r from-teal-500 to-teal-700 text-white flex flex-col justify-center items-center p-6">
          <h1 className="text-3xl font-bold tracking-wide">Train Ticket 🎟️</h1>
        </div>
        <div className="w-3/4 p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-3xl font-semibold text-gray-800">
              {stationData.start} ➝ {stationData.end}
            </h2>
            <span className="px-4 py-2 bg-teal-100 text-teal-700 text-sm font-semibold rounded-full">
              {tripData.type.toUpperCase()}
            </span>
          </div>

          <div className="text-gray-700 flex justify-between text-lg space-y-1 mb-4">
            <p>
              <span className="font-semibold">Departure:</span>{" "}
              {tripData.departureDate}
            </p>
            {tripData.type === "return" && (
              <p>
                🔄 <span className="font-semibold">Return:</span>{" "}
                {tripData.returnDate}
              </p>
            )}
          </div>

          {/* <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="text-xl font-semibold text-teal-800 mb-2">
              Passengers:
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {Object.entries(passengers)
                .filter(([_, count]) => count > 0)
                .map(([type, count]) => (
                  <p key={type} className="text-gray-700 text-lg">
                    👤 {type.charAt(0).toUpperCase() + type.slice(1)}:{" "}
                    <span className="font-bold">{count}</span>
                  </p>
                ))}
            </div>
          </div> */}
        </div>
      </div>

      {/* Layout */}
      <div className="flex flex-row w-full bg-gray-100 p-6 rounded-2xl shadow-md border border-gray-300 gap-x-10">
        {/* Sidebar */}
        <div className="flex flex-col border-2 rounded-2xl bg-white p-4 w-1/6">
        <div className="mt-5 mr-auto">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            Train Type
          </h2>
          <ul className="list-none text-gray-700">
            {trainType.map((item, index) => (
              <li key={index} className="mb-2 flex items-center">
                <input
                  type="checkbox"
                  id={`class-${index}`}
                  className="mr-2 w-5 h-5 accent-teal-600"
                />
                <label
                  htmlFor={`class-${index}`}
                  className="text-gray-800 cursor-pointer"
                >
                  {item}
                </label>
              </li>
            ))}
          </ul>
        </div>

       
          <div className="mt-5">
            <h2 className="text-2xl font-semibold text-gray-800 mb-4">Time</h2>
          </div>

          <div className="mt-6">
          {availableSeatTypes && (
            <button
              className="bg-teal-600 text-2xl font-bold border-2 p-2 rounded-xl w-full"
              onClick={() =>
                navigate("/book-now", {
                  state: {
                    trains,
                    tripData,
                    stationData,
                    journeyClass: availableSeatTypes.name,
                  },
                })
              }
            >
              Book Now
            </button> 
          )}
        </div>
        </div>
          {/* Train List */}
          <div className="w-3/4">
            <TrainDetails trains={trains} setAvailableSeatTypes={setAvailableSeatTypes} tripData={tripData} />
          </div>
        </div>
      </div>
 
  );
};

export default GetTrain;
