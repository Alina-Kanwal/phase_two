"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { api } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState<string>("");

  const handleLogin = async (data: { email: string; password: string }) => {
    try {
      setError("");
      const response = await api.login({
        email: data.email,
        password: data.password,
      });

      // Store token
      api.setToken(response.token);

      // Auto-redirect to dashboard
      router.push("/dashboard");
    } catch (err: any) {
      if (err.statusCode === 401) {
        setError("Invalid email or password. Please try again.");
      } else {
        setError(err.message || "Failed to log in. Please try again.");
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Log In</h1>
            <p className="mt-2 text-sm text-slate-600">
              Welcome back! Please enter your details
            </p>
          </div>

          <AuthForm mode="login" onSubmit={handleLogin} error={error} />

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              Don't have an account?{" "}
              <Link
                href="/signup"
                className="font-medium text-indigo-600 hover:text-indigo-500"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
