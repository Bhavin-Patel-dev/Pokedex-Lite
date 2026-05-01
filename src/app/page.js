import { getPokemonWithDetails } from "./lib/pokemon";
import PokemonClientView from "./components/PokemonClientView";

const LIMIT = 20;

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const currentPage = Number(params?.page) || 1;
  const offset = (currentPage - 1) * LIMIT;

  const { pokemon, total } = await getPokemonWithDetails(LIMIT, offset);

  const totalPages = Math.ceil(total / LIMIT);

  return (
    <main className="min-h-screen bg-gray-100">
      <PokemonClientView
        pokemon={pokemon}
        total={total}
        currentPage={currentPage}
        totalPages={totalPages}
        limit={LIMIT}
      />
    </main>
  );
}
