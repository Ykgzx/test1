"use client";
import Navbar from "../components/Navbar";
import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <>
      <Navbar />

      {/* 🔹 Sliding Banner */}
      <div className="w-full bg-black text-white py-2 overflow-hidden relative">
        <div className="whitespace-nowrap animate-slide text-center font-medium text-lg">
          🎉 Welcome!!  Enjoy exploring our website 🎉
        </div>
      </div>

      {/* 🔹 Home Page Mockup */}
      <div className="min-h-screen flex flex-col justify-center items-center bg-gradient-to-br from-green-50 to-green-100 p-6 gap-6">
        <h1 className="text-3xl font-semibold text-gray-800 mb-4">🏠 Home Page</h1>
        <p className="text-gray-600 text-center max-w-md">
          I know you eat dog but I can't prove
        </p>
        <img className="w-[50%] h-full" src="/prove.jpg" alt="" />
        <a href="/joke" className="text-xl font-bold text-white bg-purple-700 p-2 rounded-[10px]">Next</a>
        <a href="/shopping">s</a>
      </div>
    </>
  );
}
