"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import AuthForm from "@/components/AuthForm";
import { authClient } from "@/lib/auth";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState<string>("");

  const handleSignup = async (data: {
    email: string;
    password: string;
    name?: string;
  }) => {
    try {
      setError("");
      const response = await authClient.signUp.email({
        email: data.email,
        password: data.password,
        name: data.name || "",
      });

      if (response.error) {
        setError(response.error.message || "Failed to sign up. Please try again.");
        return;
      }

      // Auto-redirect to dashboard
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "Failed to sign up. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-lg shadow-sm border border-slate-200 p-8">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900">Sign Up</h1>
            <p className="mt-2 text-sm text-slate-600">
              Create your account to get started
            </p>
          </div>

          <AuthForm mode="signup" onSubmit={handleSignup} error={error} />

          <div className="mt-6 text-center">
            <p className="text-sm text-slate-600">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-indigo-600 hover:text-indigo-500"
              >
                Log in
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
