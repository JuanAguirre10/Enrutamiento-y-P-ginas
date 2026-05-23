import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        {/* Número 404 con glow */}
        <p className="text-8xl font-extrabold text-green-400 mb-2"
           style={{ textShadow: "0 0 40px rgba(74,222,128,0.5)" }}>
          404
        </p>

        <h2 className="text-2xl font-bold text-white mb-3">
          Personaje no encontrado
        </h2>
        <p className="text-zinc-500 text-sm mb-8">
          Este ser no existe en ninguna dimensión conocida del multiverso.
        </p>

        <Link
          href="/rickandmorty"
          className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-400 text-black font-bold py-2.5 px-6 rounded-xl transition-colors text-sm"
        >
          🛸 Volver al universo
        </Link>
      </div>
    </div>
  )
}
