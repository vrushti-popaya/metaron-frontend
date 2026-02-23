"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();

  if (pathname === "/viewer") return null;
  return (
    <nav className="w-full bg-white border-b border-gray-200 px-8 py-4 flex justify-between items-center">
      
      <div className="text-xl font-bold text-gray-900">
        Metaron
      </div>

      <div className="flex gap-12 text-gray-600 font-medium">
        <Link href="/" className="hover:text-black transition">
          Home
        </Link>
        <Link href="/listing" className="hover:text-black transition">
          Listings
        </Link>
        <Link href="/contact" className="hover:text-black transition">
          Contact
        </Link>
      </div>

      <button className="bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800 transition">
        Login
      </button>
    </nav>
  );
}
