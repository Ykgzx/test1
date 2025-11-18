'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SignupPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [isShaking, setIsShaking] = useState(false);
  const [showPopup, setShowPopup] = useState(false); // ✅ state สำหรับ popup

  const router = useRouter();

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!username.trim() || !password.trim()) {
      setIsShaking(true);
      setTimeout(() => {
        setShowPopup(true); // ✅ แสดง popup แทน alert
        setIsShaking(false);
      }, 100);
      return;
    }

    router.push('/home');
  };

  return (
    <>
      <style jsx global>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          20%, 60% { transform: translateX(-8px); }
          40%, 80% { transform: translateX(8px); }
        }
        .animate-shake {
          animation: shake 0.5s cubic-bezier(0.36, 0.07, 0.19, 0.97) both;
        }
      `}</style>

      <div className="min-h-screen bg-blue-200 flex flex-col justify-center items-center gap-6">
        <div
          className={`border rounded-[10px] shadow-lg p-6 flex flex-col justify-center items-center gap-4 transition-transform bg-white ${
            isShaking ? 'animate-shake' : ''
          }`}
        >
          <h1 className="text-3xl font-bold text-gray-800">Create your account</h1>
          <form onSubmit={handleSubmit} className="flex flex-col justify-center items-center gap-6">
            <input
              type="text"
              className="border rounded-[10px] p-2 w-[250px] h-[40px]"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              type="password"
              className="border rounded-[10px] p-2 w-[250px] h-[40px]"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <div className="flex justify-center items-center gap-6">
              <button
                type="button"
                onClick={() => router.back()}
                className="bg-red-500 p-2 rounded-[10px] text-white font-bold hover:bg-red-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="bg-blue-500 p-2 rounded-[10px] text-white font-bold hover:bg-blue-600"
              >
                Sign up
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* ✅ Popup */}
        {showPopup && (
            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex justify-center items-center z-50">
                <div className="bg-white rounded-[10px] p-6 shadow-xl flex flex-col items-center gap-4 w-[300px] text-center">
                    <h2 className="text-lg font-semibold text-gray-800">กรอกข้อมูลไม่ครบ!</h2>
                    <p className="text-gray-600">ใส่ข้อมูลให้ครบก่อนสิ 🥲</p>
                    <button
                        onClick={() => setShowPopup(false)}
                        className="mt-2 bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded-[8px]"
                    >
                        ปิด
                    </button>
                </div>
            </div>
        )}

    </>
  );
}
