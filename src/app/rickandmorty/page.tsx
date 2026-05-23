import Link from "next/link";
import Image from "next/image";
import { RickAndMortyResponse, RickAndMortyCharacter } from "@/types/rickandmorty";

const statusDot: Record<string, string> = {
  Alive: "bg-green-400 shadow-[0_0_6px_rgba(74,222,128,0.8)]",
  Dead: "bg-red-500",
  unknown: "bg-zinc-500",
};

const statusLabel: Record<string, string> = {
  Alive: "text-green-400",
  Dead: "text-red-400",
  unknown: "text-zinc-500",
};

async function getCharacters(): Promise<RickAndMortyCharacter[]> {
  // force-cache fuerza el caché estático (SSG) — se ejecuta una sola vez en build
  const res = await fetch("https://rickandmortyapi.com/api/character?page=1", {
    cache: "force-cache",
  });
  if (!res.ok) throw new Error("Error al cargar personajes");
  const data: RickAndMortyResponse = await res.json();
  return data.results;
}

export default async function RickAndMortyList() {
  const characters = await getCharacters();

  return (
    <div className="px-6 py-10">
      <div className="max-w-6xl mx-auto">

        {/* Encabezado */}
        <div className="mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight mb-1">
            Personajes{" "}
            <span className="text-green-400">del Universo</span>
          </h1>
          <p className="text-zinc-500 text-sm">
            Caché estático (SSG) · {characters.length} personajes cargados
          </p>
        </div>

        {/* Grid de personajes */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {characters.map((character) => (
            <Link
              key={character.id}
              href={`/rickandmorty/${character.id}`}
              className="group"
            >
              <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden transition-all duration-300 hover:border-green-500/60 hover:shadow-[0_0_24px_rgba(74,222,128,0.12)]">

                {/* Imagen con overlay */}
                <div className="relative">
                  <Image
                    width={200}
                    height={200}
                    src={character.image}
                    alt={character.name}
                    className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                    priority={false}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-zinc-900 via-transparent to-transparent" />
                  {/* Número */}
                  <span className="absolute top-2 left-2 text-[10px] font-bold bg-black/60 text-zinc-400 px-1.5 py-0.5 rounded">
                    #{character.id.toString().padStart(3, "0")}
                  </span>
                </div>

                {/* Info */}
                <div className="px-3 py-3">
                  <p className="text-white text-sm font-semibold leading-tight line-clamp-1 mb-1">
                    {character.name}
                  </p>
                  <p className="text-zinc-500 text-xs mb-2">{character.species}</p>
                  <div className="flex items-center gap-1.5">
                    <span className={`w-2 h-2 rounded-full shrink-0 ${statusDot[character.status] ?? "bg-zinc-500"}`} />
                    <span className={`text-xs font-medium ${statusLabel[character.status] ?? "text-zinc-500"}`}>
                      {character.status}
                    </span>
                  </div>
                </div>

              </div>
            </Link>
          ))}
        </div>

      </div>
    </div>
  );
}
