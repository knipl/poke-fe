
import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
	index("routes/home.tsx"),
	route("login", "routes/login.tsx"),
	route("register", "routes/register.tsx"),
	route("my-pokemon", "routes/my-pokemon.tsx"),
	route("pokemon/:name", "routes/pokemon_$name.tsx", {
		loader: () => import("./routes/pokemon_$name.loader.ts").then(m => m.default)
	}),
] satisfies RouteConfig;
