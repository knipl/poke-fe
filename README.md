
# PokéFE

PokéFE is a modern React frontend for the PokéBE NestJS backend. It provides a user-friendly interface for Pokémon management, authentication, and personal collections.

## Features
- User registration and login (JWT-based)
- Pokémon list with type filtering, search, and caught status
- Catch/release Pokémon and sync with backend
- Personal "My Pokémon" collection
- Responsive UI with Tailwind CSS
- Global state management with Redux Toolkit
- Route protection and global error handling

## Getting Started

### Prerequisites
- Node.js (v20+ recommended)
- PokéBE backend running on `http://localhost:3000`

### Installation
```bash
npm install
```

### Running the App
```bash
npm run dev
```
Visit [http://localhost:5173](http://localhost:5173) in your browser.

### Project Structure
- `src/pages/` — Main pages (Home, Login, Register, MyPokemon, PokemonDetail)
- `src/components/` — Reusable UI components (MainMenu, LoadingSpinner, PrivateRoute)
- `src/store/` — Redux slices and store setup
- `src/utils/` — Utility functions (authFetch)
- `app/` — React Router config and entry points

### Environment
- Uses Vite for fast development
- React Router v6+ for routing and data loading
- Tailwind CSS for styling

## Development Notes
- JWT is stored in Redux and localStorage
- All API requests use the backend at `http://localhost:3000`
