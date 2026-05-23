'use client'

import { useEffect } from 'react'
import Link from 'next/link'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        {/* Ícono */}
        <div className="text-7xl mb-6">💥</div>

        <h2 className="text-2xl font-extrabold text-white mb-2">
          ¡Algo explotó en el laboratorio!
        </h2>
        <p className="text-zinc-400 text-sm mb-8">{error.message}</p>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <button
            onClick={reset}
            className="bg-green-500 hover:bg-green-400 text-black font-bold py-2.5 px-6 rounded-xl transition-colors text-sm"
          >
            Reintentar portal
          </button>
          <Link
            href="/rickandmorty"
            className="bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 text-white font-semibold py-2.5 px-6 rounded-xl transition-colors text-sm"
          >
            ← Volver al universo
          </Link>
        </div>
      </div>
    </div>
  )
}
