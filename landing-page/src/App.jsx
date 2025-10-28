import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import Profiles from "./components/Profiles";

export default function App() {
  return (
    <div className="min-h-screen bg-white font-['Epilogue']">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />
      <Profiles/>

     <Footer/>
    </div>
  );
}
