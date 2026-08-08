"use client";

import Link from "next/link";

export default function Header() {
  return (
    <header className="header">
      <div className="logo">
        <Link href="/">Cine-Stream</Link>
      </div>

      <nav>
        <Link href="/">Home</Link>
        <Link href="/favorites">Favorites</Link>
      </nav>
    </header>
  );
}
