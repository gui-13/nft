"use client";

import { useState, useEffect } from "react";
import Sidebar from "@/components/Sidebar";
import TopHeader from "@/components/TopHeader";
import Hero from "@/components/Hero";
import NFTCard from "@/components/NFTCard";
import Modal from "@/components/Modal";
import { SkeletonCard } from "@/components/SkeletonCard";
import { nfts } from "@/data/nfts";
import { NFT } from "@/types/NFT";

export default function Home() {
  const [selected, setSelected] = useState<NFT | null>(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    setTimeout(() => setLoading(false), 800);
  }, []);

  const filtered = nfts.filter((nft) => {
    if (filter === "high") return Number(nft.price) > 1;
    return true;
  });

  return (
    <main className="bg-black text-white min-h-screen">
      <Sidebar />
      <TopHeader />

      <div className="ml-16 pt-20 p-6 z-0">
        <Hero />

        <div className="flex gap-2 mt-4">
          <button onClick={() => setFilter("all")}>All</button>
          <button onClick={() => setFilter("high")}>High</button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6">
          {loading
            ? Array.from({ length: 10 }).map((_, i) => <SkeletonCard key={i} />)
            : filtered.map((nft, i) => (
                <NFTCard
                  key={nft.id}
                  nft={nft}
                  index={i}
                  onClick={setSelected}
                />
              ))}
        </div>
      </div>

      <Modal nft={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
