'use client'

import { useEffect } from 'react'

interface ErrorProps {
  error: Error & { digest?: string }
  reset: () => void
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="min-h-screen bg-purple-900 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-10 text-center max-w-md">
        <h2 className="text-4xl font-bold text-red-500 mb-4">¡Algo salió mal!</h2>
        <p className="text-gray-600 mb-6">{error.message}</p>
        <button
          onClick={reset}
          className="bg-purple-900 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition"
        >
          Intentar de nuevo
        </button>
      </div>
    </div>
  )
}