import Link from "next/link";
import Image from "next/image";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { RickAndMortyCharacter, RickAndMortyResponse } from "@/types/rickandmorty";

interface CharacterPageProps {
  params: Promise<{
    id: string;
  }>;
}

const statusDot: Record<string, string> = {
  Alive: "bg-green-400 shadow-[0_0_8px_rgba(74,222,128,0.9)]",
  Dead: "bg-red-500",
  unknown: "bg-zinc-500",
};

const statusText: Record<string, string> = {
  Alive: "text-green-400",
  Dead: "text-red-400",
  unknown: "text-zinc-400",
};

async function getCharacter(id: string): Promise<RickAndMortyCharacter> {
  const res = await fetch(`https://rickandmortyapi.com/api/character/${id}`, {
    next: { revalidate: 864000 }, // ISR — revalida cada 10 días
  });
  if (res.status === 404) notFound();
  if (!res.ok) throw new Error("Error al cargar el personaje");
  return res.json();
}

// Permite que IDs no pre-generados se sirvan bajo demanda (ISR en primera visita)
export const dynamicParams = true;

export async function generateStaticParams() {
  // Pre-genera solo la primera página (20 personajes) en build time para
  // no exceder el rate-limit de la API en Vercel.
  // El resto de los 800+ personajes se genera en la primera visita gracias
  // a dynamicParams = true + revalidate de 10 días (ISR).
  try {
    const res = await fetch("https://rickandmortyapi.com/api/character?page=1");
    if (!res.ok) return [];
    const data: RickAndMortyResponse = await res.json();
    return data.results.map((c) => ({ id: String(c.id) }));
  } catch {
    return [];
  }
}

export async function generateMetadata({ params }: CharacterPageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const character = await getCharacter(id);
    return {
      title: `${character.name} - Rick and Morty`,
      description: `${character.species} de ${character.origin.name}`,
    };
  } catch {
    return { title: "Personaje - Rick and Morty" };
  }
}

export default async function CharacterDetail({ params }: CharacterPageProps) {
  const { id } = await params;
  const character = await getCharacter(id);

  return (
    <div className="min-h-screen px-4 py-10">
      <div className="max-w-3xl mx-auto">

        {/* Card principal */}
        <div className="rounded-2xl overflow-hidden border border-zinc-800 shadow-[0_0_60px_rgba(74,222,128,0.05)] bg-zinc-900">

          {/* Header oscuro con glow portal */}
          <div className="relative flex flex-col items-center py-12 px-6 bg-zinc-950 overflow-hidden">
            {/* Halo de portal detrás de la imagen */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(74,222,128,0.12)_0%,transparent_65%)]" />

            {/* Imagen con aro neón */}
            <div className="relative z-10 mb-5">
              <div className="rounded-full p-[3px] bg-linear-to-br from-green-400 to-green-700 shadow-[0_0_30px_rgba(74,222,128,0.4)]">
                <Image
                  width={180}
                  height={180}
                  src={character.image}
                  alt={character.name}
                  className="rounded-full w-44 h-44 object-cover"
                  priority
                />
              </div>
            </div>

            {/* Nombre */}
            <h1 className="relative z-10 text-3xl font-extrabold text-white text-center tracking-tight mb-2">
              {character.name}
            </h1>

            {/* Estado */}
            <div className="relative z-10 flex items-center gap-2 mb-5">
              <span className={`w-2.5 h-2.5 rounded-full ${statusDot[character.status] ?? "bg-zinc-500"}`} />
              <span className={`text-sm font-semibold ${statusText[character.status] ?? "text-zinc-400"}`}>
                {character.status}
              </span>
            </div>

            {/* Badges */}
            <div className="relative z-10 flex flex-wrap justify-center gap-2">
              <Badge label={`#${character.id.toString().padStart(3, "0")}`} />
              <Badge label={character.species} />
              <Badge label={character.gender} />
              {character.type && <Badge label={character.type} />}
            </div>
          </div>

          {/* Cuerpo de información */}
          <div className="p-6 space-y-6">

            {/* Grid de dos columnas */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InfoCard title="Información">
                <InfoRow label="Especie"  value={character.species} />
                <InfoRow label="Tipo"     value={character.type || "Desconocido"} />
                <InfoRow label="Género"   value={character.gender} />
                <InfoRow label="Estado"   value={character.status} />
              </InfoCard>

              <InfoCard title="Ubicación">
                <InfoRow label="Origen"           value={character.origin.name} />
                <InfoRow label="Última ubicación" value={character.location.name} />
                <InfoRow
                  label="Creado"
                  value={new Date(character.created).toLocaleDateString("es-PE", {
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}
                />
                <div className="flex justify-between items-start gap-3 pt-1 border-t border-zinc-700/40">
                  <span className="text-zinc-500 text-sm shrink-0">API URL</span>
                  <a
                    href={character.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-green-400 text-xs font-medium text-right hover:underline break-all"
                  >
                    {character.url}
                  </a>
                </div>
              </InfoCard>
            </div>

            {/* Episodios */}
            <div>
              <h3 className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">
                Episodios{" "}
                <span className="text-green-400 normal-case tracking-normal font-semibold">
                  ({character.episode.length} apariciones)
                </span>
              </h3>
              <div className="flex flex-wrap gap-2">
                {character.episode.map((ep) => {
                  const num = ep.split("/").pop();
                  return (
                    <span
                      key={ep}
                      className="text-xs font-bold bg-zinc-800 border border-zinc-700 hover:border-green-500/50 text-green-400 px-2.5 py-1 rounded-lg transition-colors"
                    >
                      EP {num}
                    </span>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Footer */}
          <div className="px-6 pb-6">
            <Link
              href="/rickandmorty"
              className="inline-flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 hover:border-green-500/40 text-white font-semibold py-2.5 px-5 rounded-xl transition-all text-sm"
            >
              ← Volver a personajes
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}

/* ── Componentes de UI ── */

function Badge({ label }: { label: string }) {
  return (
    <span className="text-xs font-medium bg-zinc-800 border border-zinc-700 text-zinc-300 px-3 py-1 rounded-full capitalize">
      {label}
    </span>
  );
}

function InfoCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-zinc-800/50 border border-zinc-700/60 rounded-xl p-4">
      <h3 className="text-[11px] font-bold text-zinc-500 uppercase tracking-widest mb-3">
        {title}
      </h3>
      <div className="space-y-2.5">{children}</div>
    </div>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between items-start gap-3">
      <span className="text-zinc-500 text-sm shrink-0">{label}</span>
      <span className="text-zinc-100 text-sm font-medium text-right">{value}</span>
    </div>
  );
}
