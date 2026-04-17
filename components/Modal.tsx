import Image from "next/image";
import { NFT } from "@/types/NFT";

export default function Modal({
  nft,
  onClose,
}: {
  nft: NFT | null;
  onClose: () => void;
}) {
  if (!nft) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/70 flex items-center justify-center"
    >
      <div onClick={(e) => e.stopPropagation()} className="bg-zinc-900 p-6">
        <Image src={nft.image} alt="" width={400} height={400} />
        <h2>{nft.name}</h2>
      </div>
    </div>
  );
}
