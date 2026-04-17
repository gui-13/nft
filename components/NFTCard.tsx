"use client";

import Image from "next/image";
import { NFT } from "@/types/NFT";
import { useState } from "react";

type Props = {
  nft: NFT;
  onClick: (nft: NFT) => void;
  index: number;
};

export default function NFTCard({ nft, onClick, index }: Props) {
  const [liked, setLiked] = useState(false);

  return (
    <div
      onClick={() => onClick(nft)}
      style={{ animationDelay: `${index * 50}ms` }}
      className="group bg-zinc-900 p-2 rounded-xl cursor-pointer animate-fadeUp"
    >
      <div className="relative">
        <Image
          src={nft.image}
          alt={nft.name}
          width={300}
          height={300}
          className="rounded-lg h-40 object-cover"
        />

        <button
          onClick={(e) => {
            e.stopPropagation();
            setLiked(!liked);
          }}
          className="absolute top-2 right-2"
        >
          {liked ? "❤️" : "🤍"}
        </button>
      </div>

      <p className="text-sm mt-2">{nft.name}</p>
      <p className="text-xs text-zinc-400">{nft.price} ETH</p>
    </div>
  );
}
