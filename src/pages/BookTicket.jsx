import React, { useState } from "react";
import GetTrain from "../components/GetTrain";

import GetStationsInput from "../components/GetStationsInput";

function BookTicket() {
  const [isFormComplete, setFormComplete] = useState(false);
  const [tripData, setTripData] = useState({
    type: "",
    departureDate: "",
    returnDate: "",
  });

  const [passengers, setPassengers] = useState({
    adult: 0,
    youth: 0,
    senior: 0,
  });

  const [stationData, setStationData] = useState({
    start: "",
    end: "",
  });

  const [availableTrains, setAvailableTrains] = useState([]);

  const API_URL = "http://localhost:5000/api/searchTrains";

  const isFormValid = () =>
    stationData.start && stationData.end && tripData.departureDate;

  const handleFormSubmit = async () => {
    if (!isFormValid()) {
      alert("Please fill in all required fields.");
      return;
    }

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          start_station_name: stationData.start,
          end_station_name: stationData.end,
          journey_date: tripData.departureDate,
        }),
      });

      const data = await response.json();
      if (Array.isArray(data)) {
        setAvailableTrains(data);
        setFormComplete(true);
      } else {
        console.error("Invalid response:", data);
        alert(data?.error || "No trains found.");
      }
    } catch (error) {
      console.error("Failed to fetch trains:", error);
      alert("An error occurred while fetching trains.");
    }
  };

  return (
    <div>
      {!isFormComplete ? (
        <GetStationsInput
          tripData={tripData}
          setTripData={setTripData}
          passengers={passengers}
          setPassengers={setPassengers}
          stationData={stationData}
          setStationData={setStationData}
          onSubmit={handleFormSubmit}
        />
      ) : (
        <>
          <GetTrain
            tripData={tripData}
            passengers={passengers}
            stationData={stationData}
            trains={availableTrains} 
          />
          
        </>
      )}
    </div>
  );
}

export default BookTicket;
