import Link from 'next/link'
import { IoGameController } from 'react-icons/io5'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-purple-900 flex items-center justify-center">
      <div className="bg-white rounded-2xl shadow-2xl p-10 text-center max-w-md">
        <h2 className="text-4xl font-bold text-purple-900 mb-4">
          <IoGameController size={40} className="inline-block" /> 404
        </h2>
        <p className="text-gray-600 mb-6">¡Este Pokémon no existe en la Pokédex!</p>
        <Link
          href="/pokemon"
          className="bg-purple-900 hover:bg-purple-700 text-white font-bold py-3 px-6 rounded-lg transition"
        >
          ← Volver al Pokédex
        </Link>
      </div>
    </div>
  )
}