"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession } from "@/hooks/useSession";
import Button from "./Button";
import { api } from "@/lib/api";
import { signOut } from "@/lib/auth";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, isLoading, refreshSession } = useSession();

  const handleLogout = async () => {
    try {
      await signOut();
      api.clearToken();
      await refreshSession();
      router.push("/");
    } catch (error) {
      console.error("Logout failed:", error);
      // Still redirect even if API call fails
      api.clearToken();
      router.push("/");
    }
  };

  // Don't show navbar on auth pages
  if (pathname === "/login" || pathname === "/signup") {
    return null;
  }

  return (
    <nav className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <span className="text-xl font-bold text-slate-900">Todo App</span>
          </Link>

          {/* Navigation Items */}
          <div className="flex items-center gap-4">
            {isLoading ? (
              <div className="h-8 w-24 bg-slate-200 rounded animate-pulse"></div>
            ) : user ? (
              // Authenticated state
              <>
                <span className="text-sm text-slate-600">
                  {user.name || user.email}
                </span>
                <Button variant="outline" size="sm" onClick={handleLogout}>
                  Logout
                </Button>
              </>
            ) : (
              // Unauthenticated state
              <>
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Log In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm">Sign Up</Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
