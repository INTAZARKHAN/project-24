"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 text-white px-6 py-4 shadow-lg">
      <ul className="flex space-x-8 text-lg font-semibold">
        <li>
          <Link href="/" className="hover:text-blue-400 transition">
            Home
          </Link>
        </li>
        <li>
          <Link href="/about" className="hover:text-blue-400 transition">
            About
          </Link>
        </li>
        <li>
          <Link href="/services" className="hover:text-blue-400 transition">
            Services
          </Link>
        </li>
        <li>
          <Link href="/contact" className="hover:text-blue-400 transition">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
}
