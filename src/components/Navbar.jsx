"use client";

import Link from "next/link";
import React, { useState } from "react";
import Logo from "@/components/Logo";
import { IoEyeOutline } from "react-icons/io5";
import { usePathname } from "next/navigation";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navItems = [
    { href: "/", label: "Home" },
    { href: "/projects", label: "Projects" },
    { href: "/contacts", label: "Contacts" },
  ];

  const links = navItems.map((item) => {
    const isActive =
      pathname === item.href ||
      (item.href !== "/" && pathname.startsWith(item.href));

    return (
      <li key={item.href}>
        <Link
          href={item.href}
          className={`relative block text-lg font-medium tracking-wide px-3 py-2 transition-colors duration-300 after:absolute after:left-0 after:-bottom-1 after:h-[2px] after:transition-all after:duration-300 ${
            isActive
              ? "text-primary after:w-full after:bg-primary"
              : "text-gray-300 hover:text-primary after:w-0 hover:after:w-full after:bg-primary"
          }`}
        >
          {item.label}
        </Link>
      </li>
    );
  });

  return (
    <nav className="bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 backdrop-blur-md shadow-lg sticky top-0 z-50 border-b border-gray-700">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-4 py-3">
        {/* Left - Logo */}
        <div className="flex items-center gap-2">
          <Logo />
        </div>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-4">{links}</ul>

        {/* Right - Resume Button */}
        <div className="hidden lg:flex">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-base font-semibold text-white shadow-lg hover:scale-[1.02] transform transition gap-2"
          >
            <IoEyeOutline size={20} /> Resume
          </a>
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
          <ul className="flex flex-col gap-2 px-4 py-3">{links}</ul>
          <div className="px-4 pb-4">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center rounded-lg bg-indigo-600 px-4 py-2 text-base font-semibold text-white shadow-lg hover:scale-[1.02] transform transition gap-2"
            >
              <IoEyeOutline size={20} /> Resume
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
