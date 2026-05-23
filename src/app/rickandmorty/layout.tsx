import { ReactNode } from "react";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Rick and Morty - Next.js",
  description: "Explora los personajes de Rick and Morty",
};

interface RickAndMortyLayoutProps {
  children: ReactNode;
}

export default function RickAndMortyLayout({ children }: RickAndMortyLayoutProps) {
  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <nav className="sticky top-0 z-50 border-b border-green-500/20 bg-black/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-8">
          <Link
            href="/rickandmorty"
            className="flex items-center gap-2 text-green-400 text-xl font-extrabold tracking-tight hover:text-green-300 transition-colors"
          >
            <span className="text-2xl">🛸</span> Rick &amp; Morty
          </Link>
          <Link
            href="/rickandmorty/search"
            className="text-zinc-400 font-medium hover:text-green-400 transition-colors text-sm"
          >
            🔍 Buscar personaje
          </Link>
        </div>
      </nav>
      {children}
    </div>
  );
}
