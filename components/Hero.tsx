import Image from "next/image";

export default function Hero() {
  return (
    <div className="ml-16">
      {/* CAPA */}
      <div className="relative h-56 w-full">
        <Image
          src="https://picsum.photos/1200/300"
          alt="cover"
          fill
          className="object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* PERFIL */}
      <div className="-mt-16 px-6">
        <div className="flex flex-col md:flex-row md:justify-between gap-4">
          {/* ESQUERDA */}
          <div className="flex items-end gap-4">
            <div className="relative w-28 h-28">
              <Image
                src="https://picsum.photos/200"
                alt="profile"
                fill
                className="rounded-xl border-4 border-black object-cover"
              />
            </div>

            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                CryptoPunks
                <span className="text-blue-400">✔</span>
              </h1>

              <p className="text-sm text-zinc-400">9,999 items · Ethereum</p>

              {/* BADGES */}
              <div className="flex gap-2 mt-2 flex-wrap text-xs text-zinc-400">
                <span className="bg-zinc-800 px-2 py-1 rounded">Ethereum</span>
                <span className="bg-zinc-800 px-2 py-1 rounded">Jun 2017</span>
                <span className="bg-zinc-800 px-2 py-1 rounded">PFPs</span>
              </div>
            </div>
          </div>

          {/* DIREITA (STATS) */}
          <div className="flex gap-6 text-sm text-zinc-300 mt-4 md:mt-0">
            <div>
              <p className="text-zinc-500 text-xs">FLOOR PRICE</p>
              <p className="font-semibold">25 ETH</p>
            </div>

            <div>
              <p className="text-zinc-500 text-xs">TOTAL VOLUME</p>
              <p className="font-semibold">1.4M</p>
            </div>

            <div>
              <p className="text-zinc-500 text-xs">OWNERS</p>
              <p className="font-semibold">3.8k</p>
            </div>
          </div>
        </div>

        {/* MENU + BUSCA */}
        <div className="mt-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          {/* MENU */}
          <div className="flex gap-6 text-sm text-zinc-400">
            <span className="text-white border-b-2 border-white pb-1">
              Items
            </span>
            <span>Activity</span>
            <span>Analytics</span>
            <span>About</span>
          </div>

          {/* BUSCA */}
          <input
            placeholder="Search by item or trait"
            className="bg-zinc-900 px-4 py-2 rounded-lg outline-none w-full md:w-80"
          />
        </div>
      </div>
    </div>
  );
}
