"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import TopHeader from "@/components/TopHeader";
import Hero from "@/components/Hero";
import NFTCard from "@/components/NFTCard";
import Modal from "@/components/Modal";
import { nfts } from "@/data/nfts";
import { NFT } from "@/types/NFT";

export default function Home() {
  const [selected, setSelected] = useState<NFT | null>(null);

  return (
    <main className="bg-black text-white min-h-screen">
      <Sidebar />
      <TopHeader />

      <div className="ml-16 pt-20 p-6">
        <Hero />

        {/* GRID */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3 mt-6">
          {nfts.map((nft, i) => (
            <NFTCard key={nft.id} nft={nft} index={i} onClick={setSelected} />
          ))}
        </div>
      </div>

      <Modal nft={selected} onClose={() => setSelected(null)} />
    </main>
  );
}
