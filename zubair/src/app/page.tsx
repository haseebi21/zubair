// src/app/page.tsx

"use client";
import React from "react";

const Home = () => {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-6">
      <h1 className="text-4xl font-bold text-blue-600 mb-6">
        Latest Laptops Information
      </h1>

      <p className="text-lg text-gray-700 max-w-2xl text-center mb-10">
        Laptops aaj kal productivity, gaming aur learning ke liye sabse important
        tools hain. Market mein alag alag specifications aur features ke saath 
        laptops available hain jo har user ki zaroorat ko pura karte hain.
      </p>

      <div className="grid md:grid-cols-3 gap-6 w-full max-w-5xl">
        <div className="bg-white shadow-md rounded-lg p-5 hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Gaming Laptops
          </h2>
          <p className="text-gray-600">
            High-performance processors, dedicated GPUs aur RGB keyboards ke
            saath gaming laptops gamers ke liye perfect hote hain.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-5 hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Business Laptops
          </h2>
          <p className="text-gray-600">
            Lightweight, long battery life aur professional design inhe office
            aur travel ke liye ideal banata hai.
          </p>
        </div>

        <div className="bg-white shadow-md rounded-lg p-5 hover:scale-105 transition">
          <h2 className="text-xl font-semibold text-gray-800 mb-2">
            Student Laptops
          </h2>
          <p className="text-gray-600">
            Budget-friendly, easy to carry aur multitasking ke liye reliable.
            Online classes aur assignments ke liye perfect choice.
          </p>
        </div>
      </div>
    </main>
  );
};

export default Home;