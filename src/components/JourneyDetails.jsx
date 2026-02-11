import React from "react";
import { useLocation } from "react-router-dom";

const JourneyDetails = () => {
  const location = useLocation();

  const {
    trains,
    journeyClass = "N/A",
    tripData = {},
    stationData = {},
    passengerDetails = [],
    email = "",
    mobileNumber = "",
  } = location.state || {};

  // const API_URL = "http://localhost:5000/api/seats";

  // const handleAvailSeats = async()=>{
  //   try{
  //     const response = await fetch(API_URL,{
  //       method: "POST",
  //       headers: {
  //         "Content-Type": "application/json",
  //       },
  //       body: JSON.stringify({
  //         journey_date: tripData.departureDate,
  //         train_id: trains[0].train_id
  //       })
  //     });
  //       const data = await response.json();
  //       console.log("Available Seats:", data);
  //   }
  //   catch{
  //       console.error("Error fetching available seats");
  //   }
  // }


  return (
    <div className="max-w-6xl mx-auto px-8 py-10 bg-white shadow-md rounded-md mt-10">
      <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-center text-gray-800">
        Review Journey Details
      </h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">Train & Station Info</h2>
        <div className="grid sm:grid-cols-2 gap-4 text-base sm:text-lg text-gray-700">
          <p><strong>Train Name:</strong> {trains?.[0]?.route_name || "N/A"}</p>
          <p><strong>Start Station:</strong> {stationData.start || "N/A"}</p>
          <p><strong>End Station:</strong> {stationData.end || "N/A"}</p>
          <p><strong>Arrival (Start):</strong> {trains?.[0]?.start_arrival_time || "N/A"}</p>
          <p><strong>Departure (Start):</strong> {trains?.[0]?.start_departure_time || "N/A"}</p>
          <p><strong>Arrival (End):</strong> {trains?.[0]?.end_arrival_time || "N/A"}</p>
          <p><strong>Departure (End):</strong> {trains?.[0]?.end_departure_time || "N/A"}</p>
          <p><strong>Total Distance:</strong> {trains?.[0]?.distance ? `${trains[0].distance} km` : "N/A"}</p>
          <p><strong>Journey Start Date:</strong> {tripData.departureDate || "N/A"}</p>
          <p><strong>Journey End Date:</strong> {tripData.returnDate || "N/A"}</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">Journey Summary</h2>
        <p className="text-base sm:text-lg text-gray-700"><strong>Journey Class:</strong> {journeyClass}</p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">Passenger Details</h2>
        {passengerDetails.length === 0 ? (
          <p className="text-gray-500">No passengers added.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border border-gray-300 text-sm sm:text-base">
              <thead className="bg-gray-100">
                <tr>
                  <th className="border px-3 py-2 text-left">Name</th>
                  <th className="border px-3 py-2 text-left">Age</th>
                  <th className="border px-3 py-2 text-left">Gender</th>
                  <th className="border px-3 py-2 text-left">Category</th>
                  <th className="border px-3 py-2 text-left">Berth</th>
                </tr>
              </thead>
              <tbody>
                {passengerDetails.map((p, i) => (
                  <tr key={i} className="hover:bg-gray-50">
                    <td className="border px-3 py-2">{p.name}</td>
                    <td className="border px-3 py-2">{p.age}</td>
                    <td className="border px-3 py-2">{p.gender}</td>
                    <td className="border px-3 py-2">{p.category}</td>
                    <td className="border px-3 py-2">{p.berth}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-gray-700">Additional Info</h2>
        <div className="text-base sm:text-lg text-gray-700">
          <p><strong>Email:</strong> {email || "N/A"}</p>
          <p><strong>Mobile Number:</strong> {mobileNumber || "N/A"}</p>
        </div>
      </section>

      <div className="text-center mt-10">
        <button
          onClick={() => alert("Ticket Confirmed! (Implement booking logic here)")}
          className="px-8 py-3 bg-green-600 text-white font-semibold text-lg rounded-md hover:bg-green-700 transition"
        >
          Confirm Ticket
        </button>
      </div>
    </div>
  );
};

export default JourneyDetails;
