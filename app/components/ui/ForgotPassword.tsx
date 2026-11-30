"use client";


import { useState, FormEvent } from "react";

interface ForgotPasswordProps {
  title?: string;
  description?: string;
  buttonText?: string;
  onSubmit?: (email: string) => Promise<void> | void;
}

export default function ForgotPassword({
  title = "Forgot Password?",
  description = "Enter your email address and we'll send you a reset link.",
  buttonText = "Send Reset Link",
  onSubmit,
}: ForgotPasswordProps) {

  const [email, setEmail] = useState<string>("");
  const [message, setMessage] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email.trim()) return;

    try {
      setLoading(true);
      setMessage("");

      if (onSubmit) {
        await onSubmit(email);
      } else {
        setMessage("Reset link request submitted!");
      }

    } catch (error) {
      setMessage("Something went wrong!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto bg-white p-8 rounded-2xl shadow-lg">

      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        {title}
      </h2>

      <p className="text-gray-500 text-sm mb-6">
        {description}
      </p>

      <form onSubmit={handleSubmit}>

        <label className="block text-[12px] font-bold text-gray-900">
           Email Address*
        </label>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border border-gray-200 text-black text-[13px] font-bold rounded-lg px-4 py-3 outline-none focus:ring-1 focus:ring-teal-700 mb-5"
        />

        {message && (
          <p className="text-green-600 text-sm mb-4">
            {message}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full h-[45px] bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition disabled:opacity-50  bg-gradient-to-r from-[#0c998c] to-[#087c73]" 
        >
          {loading ? "Please wait..." : buttonText}
        </button>
        <div className="text-center mt-6">
          <a
            href="/"
            className="text-teal-700 hover:underline font-medium "
          >
            Back to Login
          </a>
        </div>

      </form>
    </div>
  );
}