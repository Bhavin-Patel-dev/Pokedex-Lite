import PokemonCard from "./PokemonCard";

export default function PokemonGrid({ pokemon, isFavorite, toggleFavorite }) {
  return (
    <div className="grid gap-6 justify-items-center grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
      {pokemon.map((p) => (
        <PokemonCard
          key={p.id}
          pokemon={p}
          isFavorite={isFavorite}
          toggleFavorite={toggleFavorite}
        />
      ))}
    </div>
  );
}
