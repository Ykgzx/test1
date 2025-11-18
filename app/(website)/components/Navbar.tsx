'use client';

import { useRouter } from "next/navigation";

export default function Navbar() {

    const router = useRouter();

    return (
        <>
            <div className="flex justify-between items-center px-10 w-full h-20 bg-purple-300 text-2xl font-bold text-pink-400">
                <img className="w-[70px] h-[70px] rounded-full" src="/sigmajinwoo.jpg" alt="" />
                <button
                    onClick={() => router.push("/")}
                    className="bg-red-500 text-white rounded-md hover:bg-red-600 transition p-2"
                    >
                    Log out
                </button>
            </div>
            
        </>
    )
}