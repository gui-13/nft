import Image from "next/image";
import { NFT } from "@/types/NFT";

type Props = {
  nft: NFT | null;
  onClose: () => void;
};

export default function Modal({ nft, onClose }: Props) {
  if (!nft) return null;

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 bg-black/70 flex items-center justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-zinc-900 p-4 rounded-xl max-w-sm w-full"
      >
        <Image
          src={nft.image}
          alt={nft.name}
          width={400}
          height={400}
          className="rounded-lg"
        />

        <h2 className="mt-3 font-semibold">{nft.name}</h2>
        <p className="text-sm text-zinc-400">{nft.price} ETH</p>

        <button
          onClick={onClose}
          className="mt-4 w-full bg-blue-600 py-2 rounded-lg"
        >
          Fechar
        </button>
      </div>
    </div>
  );
}
