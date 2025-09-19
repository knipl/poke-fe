import PokemonDetail from '../../src/pages/PokemonDetail';

export async function clientLoader({ params }) {
	const { name } = params;
	if (!name) throw new Response('Missing Pokémon name', { status: 400 });
	const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
	if (!res.ok) throw new Response('Pokémon not found', { status: 404 });
	const details = await res.json();
	return details;
}

export default PokemonDetail;
