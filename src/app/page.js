"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@eyego.com");
  const [password, setPassword] = useState("123456");

  const handleLogin = (e) => {
    e.preventDefault();

    if (email === "admin@eyego.com" && password === "123456") {
      localStorage.setItem("user", email);
      router.push("/dashboard");
    } else {
      alert("Invalid email or password");
    }
  };

  return (
 <div className="bg-gray-900 min-h-screen flex items-center justify-center" >

     <form
        onSubmit={handleLogin}
        className="bg-gray-800 p-10 rounded-3xl shadow-xl w-96 transform hover:scale-105 transition duration-300"
      >
        <h2 className="text-3xl font-extrabold mb-8 text-center text-gray-100">Sign In</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 mb-5 border border-gray-700 rounded-lg bg-gray-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 mb-5 border border-gray-700 rounded-lg bg-gray-700 text-gray-200 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="w-full bg-gray-600 text-white py-3 rounded-lg font-semibold hover:bg-gray-500 transition duration-300"
        >
          Login
        </button>

        <p className="text-center text-gray-400 mt-4">Welcome back! Enter your details to continue.</p>
      </form>
    </div>
  );
}
