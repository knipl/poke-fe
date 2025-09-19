import React from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAppSelector } from 'src/store/hooks';

const MyPokemon: React.FC = () => {
  const myPokemon = useAppSelector(state => state.pokemon.caught);

  return (
    <div className="max-w-xl mx-auto mt-10 p-4">
      <h2 className="text-2xl mb-4">My Pokémon</h2>
      {myPokemon.length === 0 ? (
        <div className="text-gray-500">You haven't caught any Pokémon yet.</div>
      ) : (
        <ul className="grid grid-cols-2 gap-2">
          {myPokemon.map((name) => (
            <li key={name} className="p-2 border rounded capitalize">
              {name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default MyPokemon;
