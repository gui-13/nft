"use client";

import { useState } from "react";

export default function TopHeader() {
  const [dark, setDark] = useState(true);

  return (
    <header className="fixed top-0 left-16 right-0 h-16 bg-black flex items-center justify-between px-6 z-40">
      <h1>NFT Market</h1>

      <input
        className="bg-zinc-900 px-3 py-2 rounded w-1/3"
        placeholder="Buscar NFTs"
      />

      <div className="flex gap-2">
        <button onClick={() => setDark(!dark)}>{dark ? "🌙" : "☀️"}</button>

        <button className="bg-blue-600 px-3 py-2 rounded">Login</button>
      </div>
    </header>
  );
}
