import { useState } from "react";
import "./App.css";
import { Navbar } from "./components/Navbar";
import { Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import BookTicket from "./pages/BookTicket";
import GetTrain from "./components/GetTrain";
import BookNow from "./components/BookNow";
import JourneyDetails from "./components/JourneyDetails";
function App() {
  return (
    <>
      <Navbar />
      <div className="relative min-h-screen bg-[url('/images/train.jpg')] bg-cover bg-center flex justify-end items-center px-10">
        <div className="absolute bottom-0 left-40 text-white">
          <h1 className="text-5xl font-bold">Trains in India</h1>
          <h3 className="text-xl text-gray-200 mb-5">
            All you need to know about Indian trains, train tickets, and more
          </h3>
        </div>
        <Routes>
          <Route index element={<BookTicket />}></Route>
          <Route path="/login" element={<Login />} />
          <Route path="/get-train" element={<GetTrain />} />
          <Route path="/book-now" element={<BookNow/>}/>
          <Route path="/journey-details"  element={<JourneyDetails/>}/>
        </Routes>
      </div>
    </>
  );
}

export default App;
