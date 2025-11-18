'use client';

import Navbar from "../components/Navbar";

export default function JokePage() {
    return (
        <>
            <Navbar />
            <div className="min-h-screen flex flex-col justify-center items-center gap-6">
                <h1 className="text-2xl font-bold">Bro what!??</h1>
                <img className="w-[60%] h-full" src="/joke.jpg" alt="" />
                <a href="/home" className="text-xl font-bold text-white bg-purple-700 p-2 rounded-[10px]">Back</a>
            </div>
        </>
    )
}