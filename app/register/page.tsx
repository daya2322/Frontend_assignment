"use client";

import axios from "axios";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async () => {
    setLoading(true);
    try {
      await axios.post(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/register`, form);
      router.push("/login");
    } catch {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0d0d0f] text-white px-4">
      <div className="w-full max-w-md">
        
        {/* Heading */}
        <h1 className="text-4xl font-semibold leading-tight mb-2">
          Create your <br /> account.
        </h1>
        <p className="text-gray-400 mb-6">
          Free forever. No credit card needed.
        </p>

        {/* Full Name */}
        <div className="mb-4">
          <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
            Full Name
          </label>
          <input
            type="text"
            placeholder="John Doe"
            className="w-full px-4 py-3 rounded-lg bg-[#111] border border-gray-700 focus:border-green-500 focus:outline-none"
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
        </div>

        {/* Email */}
        <div className="mb-4">
          <label className="block text-xs uppercase tracking-wider text-gray-500 mb-2">
            Email
          </label>
          <input
            type="email"
            placeholder="you@example.com"
            className="w-full px-4 py-3 rounded-lg bg-[#111] border border-gray-700 focus:border-green-500 focus:outline-none"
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
            className="w-full px-4 py-3 rounded-lg bg-[#111] border border-gray-700 focus:border-green-500 focus:outline-none"
            onChange={(e) => setForm({ ...form, password: e.target.value })}
          />
        </div>

        {/* Button */}
        <button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full py-3 mt-2 rounded-lg bg-[#1D9E75] hover:bg-[#0F6E56] transition disabled:opacity-60"
        >
          {loading ? "Creating account..." : "Get started →"}
        </button>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-green-400 hover:text-green-300">
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}