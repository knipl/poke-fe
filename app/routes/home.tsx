import Home  from "../../src/pages/Home";

export async function clientLoader() {
	// Fetch types
	const typeRes = await fetch('https://pokeapi.co/api/v2/type');
	if (!typeRes.ok) throw new Response('Failed to fetch types', { status: typeRes.status });
	const typeData = await typeRes.json();
	const types = typeData.results.map((t: any) => t.name);

	// Fetch caught Pokémon
	let caught = [];
	const token = localStorage.getItem('token');
	if (token) {
		try {
			const caughtRes = await fetch('http://localhost:3000/pokemon/mine', {
				headers: { Authorization: `Bearer ${token}` },
			});
			if (caughtRes.ok) {
				caught = await caughtRes.json();
			}
		} catch {}
	}

	return { types, caught };
}

export default Home;
