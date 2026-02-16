import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Toast from "@/components/Toast";
import { ToastProvider } from "@/lib/toast-context";
import "./globals.css";

export const metadata: Metadata = {
  title: "Todo App",
  description: "A modern todo application with authentication",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <ToastProvider>
          <Navbar />
          {children}
          <Toast />
        </ToastProvider>
      </body>
    </html>
  );
}
