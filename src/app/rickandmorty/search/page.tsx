'use client'

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { RickAndMortyCharacter, RickAndMortyResponse } from "@/types/rickandmorty";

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

export default function SearchPage() {
  const [characters, setCharacters] = useState<RickAndMortyCharacter[]>([]);
  const [name, setName] = useState("");
  const [status, setStatus] = useState("");
  const [type, setType] = useState("");
  const [gender, setGender] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCharacters = async () => {
      setLoading(true);
      setError("");
      try {
        const params = new URLSearchParams();
        if (name)   params.append("name", name);
        if (status) params.append("status", status);
        if (type)   params.append("type", type);
        if (gender) params.append("gender", gender);

        const res = await fetch(
          `https://rickandmortyapi.com/api/character?${params.toString()}`
        );
        if (!res.ok) {
          setCharacters([]);
          setError("No se encontraron personajes.");
          return;
        }
        const data: RickAndMortyResponse = await res.json();
        setCharacters(data.results);
      } catch {
        setError("Error al buscar personajes.");
        setCharacters([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, [name, status, type, gender]);

  return (
    <div className="px-6 py-10">
      <div className="max-w-6xl mx-auto">

        {/* Encabezado */}
        <div className="mb-8">
          <h1 className="text-4xl font-extrabold tracking-tight mb-1">
            🔍 Buscador{" "}
            <span className="text-green-400">de Personajes</span>
          </h1>
          <p className="text-zinc-500 text-sm">Búsqueda en tiempo real (CSR)</p>
        </div>

        {/* Filtros */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
          <input
            type="text"
            placeholder="Nombre..."
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 text-white placeholder-zinc-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500 transition-colors"
          />
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 text-zinc-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500 transition-colors"
          >
            <option value="">Estado</option>
            <option value="alive">Alive</option>
            <option value="dead">Dead</option>
            <option value="unknown">Unknown</option>
          </select>
          <input
            type="text"
            placeholder="Tipo..."
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 text-white placeholder-zinc-500 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500 transition-colors"
          />
          <select
            value={gender}
            onChange={(e) => setGender(e.target.value)}
            className="bg-zinc-900 border border-zinc-700 text-zinc-300 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-green-500 transition-colors"
          >
            <option value="">Género</option>
            <option value="female">Female</option>
            <option value="male">Male</option>
            <option value="genderless">Genderless</option>
            <option value="unknown">Unknown</option>
          </select>
        </div>

        {/* Estados */}
        {loading && (
          <div className="flex justify-center py-16">
            <div className="flex flex-col items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-green-500 border-t-transparent animate-spin" />
              <p className="text-zinc-400 text-sm">Buscando en el multiverso...</p>
            </div>
          </div>
        )}
        {!loading && error && (
          <div className="text-center py-16">
            <p className="text-4xl mb-3">🛸</p>
            <p className="text-zinc-400">{error}</p>
          </div>
        )}

        {/* Resultados */}
        {!loading && !error && (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {characters.map((character) => (
              <Link
                key={character.id}
                href={`/rickandmorty/${character.id}`}
                className="group"
              >
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden transition-all duration-300 hover:border-green-500/60 hover:shadow-[0_0_24px_rgba(74,222,128,0.12)]">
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
                    <span className="absolute top-2 left-2 text-[10px] font-bold bg-black/60 text-zinc-400 px-1.5 py-0.5 rounded">
                      #{character.id.toString().padStart(3, "0")}
                    </span>
                  </div>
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
        )}

      </div>
    </div>
  );
}
