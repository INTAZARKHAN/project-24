import type { Metadata } from "next";
import "./globals.css";
import Navbar from "../components/Navbar";

export const metadata: Metadata = {
  title: "Intazar Khan Website",
  description: "Corporate-grade Next.js website with highlighted sections",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1 container mx-auto px-6 py-10">{children}</main>
        <footer className="bg-gray-900 text-white text-center py-5 text-sm">
          © {new Date().getFullYear()} Intazar Khan. All proprietary rights reserved.
        </footer>
      </body>
    </html>
  );
}
