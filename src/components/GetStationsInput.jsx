import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import "react-datepicker/dist/react-datepicker.css";
import NoOfPassengers from "./NoOfPassengers";

function GetStationsInput(props) {
  const {
    isFormComplete,
    setFormComplete,
    passengers,
    setPassengers,
    tripData,
    setTripData,
    stationData,
    setStationData,
  } = props;

  const [stationList, setStationList] = useState([]);
  const [filteredStations, setFilteredStations] = useState([]);
  const [availableTrains, setAvailableTrains] = useState([]);
  const [showTrains, setShowTrains] = useState(false);

  const [showDropdown, setShowDropdown] = useState({
    start: false,
    end: false,
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/stationName")
      .then((response) => response.json())
      .then((data) => {
        const stationNames = data.map((station) => station.station_name);
        setStationList(stationNames);
        setFilteredStations(stationNames);
      })
      .catch((error) => console.error("Error", error));
  }, []);

  const inputSearch = (e, inputType) => {
    const query = e.target.value;
    setStationData((prev) => ({ ...prev, [inputType]: query }));

    if (query.length === 0) {
      setFilteredStations(stationList);
    } else {
      const filtered = stationList.filter((station) =>
        station.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredStations(filtered);
    }
  };

  const dropdownList = (filteredList, onSelect) => {
    return (
      <ul className="absolute w-full bg-white border rounded mt-1 shadow-lg z-10 max-h-48 overflow-y-auto">
        {filteredList.length > 0 ? (
          filteredList.map((item, index) => (
            <li
              key={index}
              className="p-2 cursor-pointer hover:bg-gray-200"
              onMouseDown={() => onSelect(item)}
            >
              {item}
            </li>
          ))
        ) : (
          <li className="p-2 text-gray-500">No results found</li>
        )}
      </ul>
    );
  };

  return (
    <div className="bg-white backdrop-blur-md shadow-lg rounded-lg p-6 w-full max-w-md absolute right-95 top-30">
      <h2 className="text-xl font-bold mb-4 text-center">Book Your Train</h2>

      <div className="rounded-lg w-full max-w-sm">
        <div className="flex flex-col border border-gray-100 rounded">
          {/* From Station Input */}
          <div className="p-3 relative bg-gray-200">
            <label className="absolute top-1 left-3 text-gray-600 text-sm">
              From <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full pt-5 pl-3 bg-transparent focus:outline-none"
              placeholder="Search City or Station..."
              value={stationData.start}
              onChange={(e) => inputSearch(e, "start")}
              onFocus={() => {
                setShowDropdown({ start: true, end: false });
                setFilteredStations(stationList);
              }}
              onBlur={() => setShowDropdown({ start: false, end: false })}
              required
            />
            {showDropdown.start &&
              dropdownList(filteredStations, (station) => {
                setStationData((prev) => ({ ...prev, start: station }));
                setShowDropdown({ start: false, end: false });
              })}
          </div>

          <div className="w-full h-px bg-gray-400"></div>

          {/* To Station Input */}
          <div className="p-3 relative bg-gray-200">
            <label className="absolute top-1 left-3 text-gray-600 text-sm">
              To <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              className="w-full pt-5 pl-3 bg-transparent focus:outline-none"
              placeholder="Search City or Station..."
              value={stationData.end}
              onChange={(e) => inputSearch(e, "end")}
              onFocus={() => {
                setShowDropdown({ start: false, end: true });
                setFilteredStations(stationList);
              }}
              onBlur={() => setShowDropdown({ start: false, end: false })}
              required
            />
            {showDropdown.end &&
              dropdownList(filteredStations, (station) => {
                setStationData((prev) => ({ ...prev, end: station }));
                setShowDropdown({ start: false, end: false });
              })}
          </div>
        </div>
      </div>

      {/* Trip Type Selection */}
      <div className="flex space-x-4 mb-4">
        <button
          onClick={() => setTripData((prev) => ({ ...prev, type: "oneway" }))}
          className={`flex-1 p-2 mt-3 border-2 rounded border-teal-800 ${
            tripData.type === "oneway"
              ? "bg-teal-900 text-white"
              : "bg-gray-100 text-black"
          }`}
        >
          One-way
        </button>
        <button
          onClick={() => setTripData((prev) => ({ ...prev, type: "return" }))}
          className={`flex-1 p-2 mt-3 border-2 rounded border-teal-800 ${
            tripData.type === "return"
              ? "bg-teal-900 text-white"
              : "bg-gray-100 text-black"
          }`}
        >
          Return
        </button>
      </div>

      {/* Departure Date */}
      <label className="block mb-2">Departure Date</label>
      <input
        type="date"
        onChange={(e) =>
          setTripData((prev) => ({ ...prev, departureDate: e.target.value }))
        }
        className="w-full p-2 border rounded mb-4"
      />

      {/* Return Date */}
      {tripData.type === "return" && (
        <>
          <label className="block mb-2">Return Date</label>
          <input
            type="date"
            onChange={(e) =>
              setTripData((prev) => ({ ...prev, returnDate: e.target.value }))
            }
            className="w-full p-2 border rounded mb-4"
          />
        </>
      )}

      {/* Passengers Component */}
      <NoOfPassengers
        passengers={passengers}
        onPassengerChange={setPassengers}
      />

      {/* Submit Button */}
      <button
        className="w-full bg-teal-700 text-white p-2 rounded mt-4 py-4"
      
        onClick={props.onSubmit}
        
      >
        Get Cheapest Tickets
      </button>
      {showTrains && (
        <GetTrain
          passengers={passengers}
          tripData={tripData}
          stationData={stationData}
          trains={availableTrains}
        />
      )}
      <Outlet />
    </div>
  );
}

export default GetStationsInput;
