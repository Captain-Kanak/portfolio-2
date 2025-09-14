"use client";

import Link from "next/link";
import Image from "next/image";
import React from "react";

export default function Logo() {
  return (
    <Link href="/" className="flex items-center gap-1">
      <Image
        src="/logo.png"
        alt="Logo"
        width={50}
        height={50}
        className="w-[30px] lg:w-[40px] h-[40px] lg:h-[50px]"
        priority
      />
      <h1 className="text-indigo-400 text-xl lg:text-2xl font-bold">
        Lazy<span className="text-sky-400">Programmer</span>
      </h1>
    </Link>
  );
}
