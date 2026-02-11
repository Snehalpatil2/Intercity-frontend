import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const TrainDetails = ({ trains, setAvailableSeatTypes, tripData }) => {
  const weekDays = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];
  const navigate = useNavigate();

  const API_URL = "http://localhost:5000/api/seats";

  const [availableClasses, setAvailableClasses] = useState([]);
  const [selectedClass, setSelectedClass] = useState({});

  // Fetch available seat types for each train on load
  useEffect(() => {
    if (!trains.length) return;

    const fetchAllSeats = async () => {
      const results = [];

      await Promise.all(
        trains.map(async (train, index) => {
          try {
            const response = await fetch(API_URL, {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
              },
              body: JSON.stringify({
                journey_date: tripData.departureDate,
                train_id: train.train_id,
              }),
            });

            const seatArray = await response.json();
            console.log("Seats",seatArray);

           
            const classObj = {};
            seatArray.forEach((item) => {
              classObj[item.seat_type] = {
                name: item.seat_type,
                avail: item.available_seats,
              };
            });

            results[index] = classObj;
          } catch (error) {
            console.error("Error fetching seats for train:", train.train_id, error);
            results[index] = {};
          }
        })
      );

      setAvailableClasses(results);
    };

    fetchAllSeats();
  }, [trains, tripData]);

  const handleJourneyClass = (index, classData) => {
    setSelectedClass((prev) => ({
      ...prev,
      [index]: classData,
    }));
    setAvailableSeatTypes(classData); // Send to parent
  };

  const handleClose = (index) => {
    setSelectedClass((prev) => ({
      ...prev,
      [index]: null,
    }));
  };

  return (
    <div>
      {trains.map((train, index) => {
        const availDays = train.runs_on?.split(",") || [];
        const days = {};
        weekDays.forEach((day) => {
          days[day] = availDays.includes(day) ? "available" : "unavailable";
        });

        return (
          <div
            key={index}
            className="border p-4 rounded-xl mb-6 bg-white shadow-md"
          >
            <div className="flex justify-between items-center mb-3">
              <div>
                <h2 className="text-2xl font-bold text-gray-800">
                  {train.train_name ?? "Unnamed Train"}
                </h2>
                <p className="text-gray-500 italic">
                  Route: {train.route_name ?? "N/A"}
                </p>
              </div>

              <div className="text-xl">
                Runs On:{" "}
                {Object.keys(days).map((day, idx) => (
                  <span
                    key={idx}
                    className={`ml-1 font-bold ${
                      days[day] === "available"
                        ? "text-teal-700"
                        : "text-gray-400"
                    }`}
                  >
                    {day}
                  </span>
                ))}
              </div>
            </div>

            <hr className="mb-3" />

            <div className="grid grid-cols-2 gap-y-1 text-gray-700 flex-row">
              <div className="flex-col">
                <p>
                  <strong>From:</strong> {train.start_station ?? "N/A"}
                </p>
                <p>
                  <strong>Arrival:</strong> {train.start_arrival_time ?? "N/A"}
                </p>
                <p>
                  <strong>Departure:</strong>{" "}
                  {train.start_departure_time ?? "N/A"}
                </p>
              </div>
              <div className="flex-col">
                <p>
                  <strong>To:</strong> {train.end_station ?? "N/A"}
                </p>
                <p>
                  <strong>Arrival:</strong> {train.end_arrival_time ?? "N/A"}
                </p>
                <p>
                  <strong>Departure:</strong>{" "}
                  {train.end_departure_time ?? "N/A"}
                </p>
              </div>

              <p>
                <strong>Distance:</strong> {train.distance ?? "N/A"} km
              </p>
            </div>

            {/* Journey Classes */}
            <div className="mt-4">
              <ul className="list-none text-gray-700 flex flex-row flex-wrap">
                {availableClasses[index] &&
                  Object.keys(availableClasses[index]).map((type, idx) => (
                    <li key={idx} className="mb-1">
                      <button
                        onClick={() =>
                          handleJourneyClass(index, availableClasses[index][type])
                        }
                        className={`mx-2 border-1 p-2 border-teal-500 rounded ${
                          selectedClass[index]?.name === type
                            ? "bg-teal-900 text-white"
                            : ""
                        }`}
                      >
                        {type}
                      </button>
                    </li>
                  ))}
              </ul>
            </div>

            {/* Selected Class Details */}
            {selectedClass[index] && (
              <div
                className="bg-gray-200 border-2 w-56 p-3 mt-3 rounded"
                onClick={() => setAvailableSeatTypes(selectedClass[index])}
              >
                <button
                  onClick={() => handleClose(index)}
                  className="text-gray-400 hover:bg-gray-200 rounded-full float-right"
                >
                  ✖
                </button>
                <h4 className="text-lg font-semibold">
                  {selectedClass[index].name}
                </h4>
                <p>
                  AVL:{" "}
                  <span className="text-green-600 font-bold">
                    {selectedClass[index].avail}
                  </span>
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default TrainDetails;
