"use client";

import axios from "axios";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, form);
      localStorage.setItem("token", res.data.token);
      router.push("/dashboard");
    } catch {
      alert("Invalid email or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d0d0f] text-white px-4">
      <div className="w-full max-w-md">
        
        {/* Heading */}
        <h1 className="text-4xl font-semibold leading-tight mb-2">
          Welcome <br /> back.
        </h1>
        <p className="text-gray-400 mb-6">
          Sign in to continue your learning journey.
        </p>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-lg bg-[#111] border border-gray-700 focus:border-purple-500 focus:outline-none"
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
        </div>

        {/* Password */}
        <div className="mb-4">
          <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
            Password
          </label>
          <input
            type="password"
            placeholder="••••••••"
            className="w-full px-4 py-3 rounded-lg bg-[#111] border border-gray-700 focus:border-purple-500 focus:outline-none"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        {/* Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full py-3 mt-2 rounded-lg bg-[#7F77DD] hover:bg-[#6b63c7] transition disabled:opacity-60"
        >
          {loading ? "Signing in..." : "Sign in →"}
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Don&apos;t have an account?{" "}
          <a href="/register" className="text-purple-400 hover:text-purple-300">
            Create one free
          </a>
        </p>
      </div>
    </div>
  );
}