import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

const BookNow = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [passengerForm, setPassengerForm] = useState(false);
  const [passengerDetails, setPassengerDetails] = useState([]);
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  const { trains, journeyClass, tripData, stationData } = location.state || {};

  const berthPreference = [
    "No Preference",
    "Lower",
    "Middle",
    "Upper",
    "Side Lower",
    "Side Upper",
  ];
  const Genders = ["Male", "Female", "Other"];

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm();

  const selectedGender = watch("gender", "");
  const selectedBerth = watch("berth", "");

  const onSubmit = (data) => {
    const newPassenger = {
      name: data.fullName,
      age: data.age,
      gender: data.gender,
      berth: data.berth || "No Preference",
      category:
        data.age >= 60 ? "Senior Citizen" : data.age < 18 ? "Child" : "Adult",
    };

    if (editingIndex !== null) {
      const updated = [...passengerDetails];
      updated[editingIndex] = newPassenger;
      setPassengerDetails(updated);
      setEditingIndex(null);
    } else {
      setPassengerDetails((prev) => [...prev, newPassenger]);
    }

    reset();
    setPassengerForm(false);
  };

  const goToReviewPage = () => {
    if (!email || !mobileNumber || passengerDetails.length === 0) {
      alert("Please fill in email, mobile number, and add at least one passenger.");
      return;
    }

    navigate("/journey-details", {
      state: {
        trains,
        journeyClass,
        tripData,
        stationData,
        passengerDetails,
        email,
        mobileNumber,
      },
    });
  };

  return (
    <div className="absolute w-[60%] right-5 left-5 lg:right-40 lg:left-40 top-30 bg-gray-100 border rounded-2xl p-3">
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

          <div className="text-gray-700 flex justify-between text-lg space-y-1 mb-4 font-semibold">
            <p>
              <span>Departure:</span> {tripData.departureDate}
            </p>  
            {tripData.type === "return" && (
              <p>
                🔄 <span className="font-semibold">Return:</span>{" "}
                {tripData.returnDate}
              </p>
            )}
          </div>
          <div className="font-semibold text-gray-700 text-lg">
            <span>Seat Type: {journeyClass}</span>
          </div>
        </div>
      </div>
      <hr className="mb-4 border-gray-400" />

      <div className="flex justify-between mb-3">
        <span className="font-semibold text-2xl">Enter passengers details:</span>
        <button
          className="bg-teal-700 text-white p-3 rounded-full font-semibold shadow-lg hover:from-teal-600 hover:to-teal-800 transition duration-300 transform hover:scale-105 w-48"
          onClick={() => setPassengerForm(!passengerForm)}
        >
          ➕ Add Passenger
        </button>
      </div>

      <hr className="border-gray-400" />
      {passengerForm && (
        <div className="border mt-4 bg-white shadow-lg rounded-lg p-6 w-[69%] ml-45">
          <h2 className="text-xl font-bold text-gray-700 mb-4">Passenger Details</h2>

          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col space-y-3">
            <div className="flex items-center gap-4">
              <label className="text-gray-700 font-medium whitespace-nowrap">Full Name:</label>
              <input
                type="text"
                {...register("fullName", { required: "Fullname is required" })}
                className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Enter your full name"
              />
              {errors.fullName && <p className="text-red-500">{errors.fullName.message}</p>}
            </div>

            <div className="flex items-center gap-4">
              <label className="text-gray-700 font-medium">Age:</label>
              <input
                type="number"
                {...register("age", {
                  required: "Age is required",
                  min: 1,
                  valueAsNumber: true,
                })}
                className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500"
                placeholder="Enter your age"
              />
              {errors.age && <p className="text-red-500">{errors.age.message}</p>}
            </div>

            <div className="mt-2">
              <label className="text-gray-700 font-medium ">Gender:</label>
              {Genders.map((gender) => (
                <label
                  key={gender}
                  className={`cursor-pointer px-4 py-2 rounded-lg ml-3 font-medium transition duration-300 ${
                    selectedGender === gender
                      ? "bg-teal-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-teal-700 hover:text-white"
                  }`}
                >
                  <input
                    type="radio"
                    value={gender}
                    {...register("gender")}
                    className="hidden"
                    onChange={() => setValue("gender", gender)}
                  />
                  {gender}
                </label>
              ))}
            </div>

            <div className="mt-3">
              <label className="text-gray-700 font-medium">Berth Preference:</label>
              {berthPreference.map((berth) => (
                <label
                  key={berth}
                  className={`cursor-pointer px-4 py-2 rounded-lg ml-3 font-medium transition duration-300 ${
                    selectedBerth === berth
                      ? "bg-teal-600 text-white"
                      : "bg-gray-200 text-gray-700 hover:bg-teal-700 hover:text-white"
                  }`}
                >
                  <input
                    type="radio"
                    value={berth}
                    {...register("berth")}
                    className="hidden"
                    onChange={() => setValue("berth", berth)}
                  />
                  {berth}
                </label>
              ))}
            </div>

            <div className="flex justify-center mt-6">
              <button
                type="submit"
                className="w-45 bg-teal-600 text-white p-3 rounded-lg font-semibold hover:bg-teal-700 transition duration-300"
              >
                Submit
              </button>
            </div>
          </form>
        </div>
      )}

      {passengerDetails.length > 0 ? (
        passengerDetails.map((passenger, index) => (
          <div
            key={index}
            className="border rounded-xl shadow-lg p-5 mt-5 w-[60%] mx-auto bg-white"
          >
            <h2 className="font-bold text-2xl text-gray-800 text-center mb-4">All Passengers</h2>
            <hr className="border-gray-400" />
            <div className="p-4 border-b last:border-b-0 bg-gray-50 rounded-lg mb-3 shadow-md hover:shadow-lg transition duration-300 flex justify-between items-center">
              <div>
                <p className="text-lg font-semibold text-gray-700">
                  <span className="text-teal-600">Name:</span> {passenger.name}
                </p>
                <p className="text-lg font-semibold text-gray-700">
                  <span className="text-teal-600">Age:</span> {passenger.age}
                </p>
                <p className="text-lg font-semibold text-gray-700">
                  <span className="text-teal-600">Gender:</span> {passenger.gender}
                </p>
                <p className="text-lg font-semibold text-gray-700">
                  <span className="text-teal-600">Berth Preference:</span> {passenger.berth}
                </p>
              </div>
              <button
                onClick={() => {
                  setPassengerDetails(passengerDetails.filter((_, i) => i !== index));
                }}
                className="px-4 py-2 bg-red-500 text-white rounded-lg font-semibold"
              >
                Delete
              </button>
            </div>
          </div>
        ))
      ) : (
        <p className="text-center text-gray-500">No passengers added yet.</p>
      )}

      <div className="mt-6 w-full max-w-md mx-auto">
        <label className="block mb-2 text-gray-700 font-semibold">Email:</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-lg mb-4"
          placeholder="Enter your email"
        />

        <label className="block mb-2 text-gray-700 font-semibold">Mobile Number:</label>
        <input
          type="tel"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value)}
          className="w-full p-2 border border-gray-300 rounded-lg mb-4"
          placeholder="Enter your mobile number"
        />
      </div>

      <div className="flex justify-center mt-4">
        <button
          onClick={goToReviewPage}
          className="border-2 rounded-2xl p-3 bg-teal-700 text-white font-bold hover:bg-teal-800 transition"
        >
          Review Journey Details
        </button>
      </div>
    </div>
  );
};

export default BookNow;
