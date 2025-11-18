"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [formPos, setFormPos] = useState({ x: 0, y: 0 });

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // ตรวจสอบว่ากรอกครบหรือไม่
    if (!username || !password) {
      // ขยับ form แบบสุ่ม
      const x = Math.floor(Math.random() * 200 - 100); // -100 ถึง 100 px
      const y = Math.floor(Math.random() * 200 - 100);
      setFormPos({ x, y });
      return; // ไม่ redirect
    }

    // mock redirect
    router.push("/shopping");
  };

  return (
    <>

      {/* Login Form */}
      <div className="min-h-screen flex justify-center items-center bg-gradient-to-br from-blue-50 to-blue-100 p-4">
        <form
          onSubmit={handleLogin}
          style={{
            transform: `translate(${formPos.x}px, ${formPos.y}px)`,
            transition: "transform 0.3s ease",
          }}
          className="flex flex-col justify-center items-center gap-5 bg-white border border-gray-200 rounded-xl shadow-md p-8 w-full max-w-sm relative"
        >
          <h1 className="text-2xl font-semibold text-gray-800">Login</h1>

          {/* Username */}
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full h-10 border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Username"
          />

          {/* Password + Show/Hide */}
          <div className="w-full relative">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-md p-2 pr-10 focus:outline-none focus:ring-2 focus:ring-blue-400"
              placeholder="Password"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-2 top-1/2 transform -translate-y-1/2 text-gray-500 hover:text-blue-600"
            >
              {showPassword ? "🙈" : "👁️"}
            </button>
          </div>

          <div className="flex justify-between w-full text-sm text-blue-500 text-[12px]">
            <a
              href="/forgotpassword"
              className="hover:text-blue-700 hover:underline"
            >
              Forgot password?
            </a>
            <div className="flex gap-1">
              <span className="text-gray-600">Don't have an account?</span>
              <a
                href="/signup"
                className="font-medium hover:text-blue-700 hover:underline"
              >
                Sign up
              </a>
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-2 mt-2 rounded-md bg-blue-500 text-white font-semibold hover:bg-blue-600 transition duration-200"
          >
            Submit
          </button>
        </form>
      </div>
    </>
  );
}
