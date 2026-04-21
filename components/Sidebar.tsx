"use client";

import { useState } from "react";
import {
  LayoutDashboard,
  Home,
  Search,
  Gem,
  BarChart,
  User,
} from "lucide-react";

export default function Sidebar() {
  const [open, setOpen] = useState(false);

  const menu = [
    { icon: <Home size={20} />, label: "Home" },
    { icon: <Search size={20} />, label: "Explore" },
    { icon: <Gem size={20} />, label: "NFTs" },
    { icon: <BarChart size={20} />, label: "Stats" },
    { icon: <User size={20} />, label: "Profile" },
  ];

  return (
    <div
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      className={`
        fixed left-0 top-0 h-full bg-zinc-900 text-white z-50
        transition-all duration-300 ease-in-out
        ${open ? "w-56" : "w-16"}
      `}
    >
      {/* HEADER */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-zinc-800">
        <div className="flex items-center justify-center w-6 h-6 shrink-0">
          <LayoutDashboard size={20} />
        </div>

        <span
          className={`
            transition-all duration-300 whitespace-nowrap
            ${open ? "opacity-100 ml-1" : "opacity-0 w-0 overflow-hidden"}
          `}
        >
          NFT Market
        </span>
      </div>

      {/* MENU */}
      <nav className="flex flex-col gap-2 p-3 text-sm">
        {menu.map((item, i) => (
          <button
            key={i}
            className="
              flex items-center gap-3 px-3 py-2 rounded-lg
              hover:bg-zinc-800 transition duration-200
            "
          >
            {/* ÍCONE */}
            <div className="flex items-center justify-center w-6 h-6 shrink-0">
              {item.icon}
            </div>

            {/* TEXTO */}
            <span
              className={`
                transition-all duration-300 whitespace-nowrap
                ${open ? "opacity-100" : "opacity-0 w-0 overflow-hidden"}
              `}
            >
              {item.label}
            </span>
          </button>
        ))}
      </nav>
    </div>
  );
}
