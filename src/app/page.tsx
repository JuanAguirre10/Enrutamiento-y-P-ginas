import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 dark:bg-black min-h-screen p-8">
      <main className="flex flex-col items-center gap-10 max-w-2xl w-full">
        <h1 className="text-4xl font-bold text-center text-black dark:text-white tracking-tight">
          Next.js SSG & ISR
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-center text-lg">
          Demos de estrategias de renderizado con Next.js App Router
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          <Link
            href="/pokemon"
            className="group flex flex-col gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 shadow-sm hover:shadow-md transition-all hover:border-purple-400"
          >
            <span className="text-4xl">🎮</span>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white group-hover:text-purple-600 transition">
              Pokédex
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">
              Lista de los primeros 151 Pokémon con ISR (revalidación cada 24 h) y páginas de detalle pre-generadas con SSG.
            </p>
            <span className="mt-auto text-xs font-semibold text-purple-600 uppercase tracking-wide">
              ISR + SSG →
            </span>
          </Link>

          <Link
            href="/rickandmorty"
            className="group flex flex-col gap-3 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 p-8 shadow-sm hover:shadow-md transition-all hover:border-green-400"
          >
            <span className="text-4xl">🛸</span>
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white group-hover:text-green-600 transition">
              Rick and Morty
            </h2>
            <p className="text-zinc-500 dark:text-zinc-400 text-sm">
              Lista completa de personajes con SSG (force-cache), búsqueda en tiempo real (CSR) y detalle con ISR (revalidación cada 10 días).
            </p>
            <span className="mt-auto text-xs font-semibold text-green-600 uppercase tracking-wide">
              SSG + CSR + ISR →
            </span>
          </Link>
        </div>
      </main>
    </div>
  );
}
