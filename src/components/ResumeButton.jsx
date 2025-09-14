"use client";

import React from "react";
import { IoEyeOutline } from "react-icons/io5";

export default function ResumeButton() {
  return (
    <div>
      <a
        href="/resume.pdf"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center rounded-md bg-indigo-600 px-3 lg:px-5 py-2 lg:py-3 text-base font-semibold text-white shadow-lg hover:scale-[1.02] transform transition cursor-pointer gap-2"
      >
        <IoEyeOutline size={20} /> Resume
      </a>
    </div>
  );
}
