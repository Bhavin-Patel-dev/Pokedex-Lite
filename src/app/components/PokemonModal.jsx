"use client";

export default function PokemonModal({ pokemon, onClose }) {
  if (!pokemon) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={onClose} // ✅ click outside to close
    >
      <div
        className="bg-white rounded-lg p-6 w-96 relative"
        onClick={(e) => e.stopPropagation()} // ✅ prevent close inside
      >
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 hover:text-black"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold capitalize mb-4">{pokemon.name}</h2>

        <img src={pokemon.image} alt={pokemon.name} className="w-40 mx-auto" />

        <div className="mt-4 space-y-2 text-sm">
          <p>HP: {pokemon.stats?.hp}</p>
          <p>Attack: {pokemon.stats?.attack}</p>
          <p>Defense: {pokemon.stats?.defense}</p>
        </div>

        <div className="mt-4">
          <h3 className="font-semibold">Abilities:</h3>
          <ul className="list-disc ml-5 text-sm">
            {pokemon.abilities?.map((a) => (
              <li key={a}>{a}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
