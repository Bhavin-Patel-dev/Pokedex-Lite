const BASE_URL = "https://pokeapi.co/api/v2";

// Fetching Pokemon List - (Pagination)
export async function getPokemonList(limit = 20, offset = 0) {
  const res = await fetch(
    `${BASE_URL}/pokemon?limit=${limit}&offset=${offset}`,
  );

  if (!res.ok) throw new Error("Failed to fetch Pokemon list");

  const data = await res.json();
  return data;
}

// Fetching single pokemon details by name or Id
export const getPokemonDetails = async (nameOrId) => {
  const res = await fetch(`${BASE_URL}/pokemon/${nameOrId}`);

  if (!res.ok) throw new Error(`Failed to fetch details for ${nameOrId}`);

  const data = await res.json();
  return {
    id: data.id,
    name: data.name,
    image:
      data.sprites.other["official-artwork"].front_default ||
      data.sprites.front_default,

    types: data.types.map((t) => t.type.name),
    stats: data.stats.map((s) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),

    abilities: data.abilities.map((a) => a.ability.name),
    height: data.height,
    weight: data.weight,
  };
};

// fetching full list with details
export async function getPokemonWithDetails(limit = 20, offset = 0) {
  const listData = await getPokemonList(limit, offset);

  const details = listData.results.map((pokemon) =>
    getPokemonDetails(pokemon.name),
  );

  const allPokemon = await Promise.all(details);

  // Filtering out special forms (id>1025)
  const pokemonList = allPokemon.filter((p) => p.id <= 1025).slice(0, limit);

  return {
    pokemon: pokemonList,
    total: 1025,
  };
}
