"use client";

import Link from "next/link";
import React, { useState } from "react";
import Logo from "@/components/Logo";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";
import ResumeButton from "@/components/ResumeButton";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/contacts", label: "Contacts" },
  ];

  const links = navItems.map((item) => {
    const isActive = pathname === item.href;

    return (
      <li key={item.href}>
        <Link
          href={item.href}
          className={`text-xl font-semibold p-2 transition-all duration-300 ${
            isActive
              ? "text-indigo-400 border-b-2"
              : "text-gray-300 hover:text-indigo-500 hover:border-b-2"
          }`}
        >
          {item.label}
        </Link>
      </li>
    );
  });

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-700 to-gray-900 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-700">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 lg:px-0 py-3">
        {/* Left - Logo */}
        <Logo />

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-4">{links}</ul>

        {/* Right - Resume Button */}
        <div className="hidden lg:block">
          <ResumeButton />
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-gray-300 hover:text-white transition"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <FiX size={28} /> : <FiMenu size={28} />}
        </button>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="lg:hidden bg-gray-900/95 backdrop-blur-md border-t border-gray-700 shadow-lg">
          <ul className="flex flex-col items-center gap-3 p-2">{links}</ul>
        </div>
      )}
    </nav>
  );
}
