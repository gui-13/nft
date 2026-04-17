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

  return (
    <>
      {/* BOTÃO MOBILE */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden fixed top-4 left-4 z-50 bg-zinc-900 p-2 rounded-lg"
      >
        ☰
      </button>

      {/* OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 md:hidden"
        />
      )}

      {/* SIDEBAR */}
      <div
        onMouseEnter={() => window.innerWidth > 768 && setOpen(true)}
        onMouseLeave={() => window.innerWidth > 768 && setOpen(false)}
        className={`
          fixed left-0 top-0 h-full bg-zinc-900 text-white z-50
          transition-all duration-300 ease-in-out

          ${open ? "translate-x-0 w-56" : "-translate-x-full md:translate-x-0 md:w-16"}
        `}
      >
        {/* HEADER */}
        <div className="flex items-center gap-3 px-6 h-16 border-b border-zinc-800">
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
          {[
            { icon: <Home size={20} />, label: "Home" },
            { icon: <Search size={20} />, label: "Explore" },
            { icon: <Gem size={20} />, label: "NFTs" },
            { icon: <BarChart size={20} />, label: "Stats" },
            { icon: <User size={20} />, label: "Profile" },
          ].map((item, i) => (
            <button
              key={i}
              className="
                flex items-center gap-3 px-3 py-2 rounded-lg
                hover:bg-zinc-800 transition-all duration-200
                hover:translate-x-1
              "
            >
              {/* ÍCONE COM TAMANHO FIXO */}
              <div className="flex items-center justify-center w-6 h-6 shrink-0">
                {item.icon}
              </div>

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
    </>
  );
}
