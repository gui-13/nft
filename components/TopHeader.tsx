export default function TopHeader() {
  return (
    <header className="fixed top-0 left-16 right-0 h-16 bg-black flex items-center justify-between px-6 z-40">
      <h1>NFT Market</h1>

      <input
        className="bg-zinc-900 px-3 py-2 rounded w-1/3"
        placeholder="Buscar NFTs"
      />

      <button className="bg-blue-600 px-3 py-2 hover:bg-blue-700 cursor-pointer rounded">
        Connect Wallet
      </button>
    </header>
  );
}
