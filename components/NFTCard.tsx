"use client";

import Image from "next/image";
import { NFT } from "@/types/NFT";

type Props = {
  nft: NFT;
  onClick: (nft: NFT) => void;
  index: number;
};

export default function NFTCard({ nft, onClick, index }: Props) {
  return (
    <div
      onClick={() => onClick(nft)}
      style={{ animationDelay: `${index * 50}ms` }}
      className="group bg-zinc-900 p-2 rounded-xl cursor-pointer animate-fadeUp
      hover:scale-105 hover:shadow-xl transition duration-300"
    >
      <div className="relative">
        <Image
          src={nft.image}
          alt={nft.name}
          width={300}
          height={300}
          className="rounded-lg h-40 object-cover"
        />
      </div>

      <p className="text-sm mt-2">{nft.name}</p>
      <p className="text-xs text-zinc-400">{nft.price} ETH</p>
    </div>
  );
}
