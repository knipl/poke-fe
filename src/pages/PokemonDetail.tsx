import React, { useEffect, useState } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import { authFetch } from '../utils/authFetch';
import { useLoaderData, useParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from 'src/store/hooks';
import { setCaught } from '../store/pokemonSlice';

const PokemonDetail: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  const details = useLoaderData() as any;
  const dispatch = useAppDispatch();
  const caught = useAppSelector(state => state.pokemon.caught);
  const token = useAppSelector(state => state.auth.token);
  const [error, setError] = useState<string | null>(null);
  const [actionLoading, setActionLoading] = useState(false);

  // No need to fetch caught Pokémon here; use global state

  const isCaught = caught.includes(name || '');

  const handleCatchRelease = async () => {
    if (!token || !name) return;
    setActionLoading(true);
    try {
      const url = `http://localhost:3000/pokemon/${isCaught ? 'release' : 'catch'}`;
      const res = await authFetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ pokemonName: name }),
      });
      if (!res.ok) throw new Error('Action failed');
      // Update caught list (ideally refetch from backend)
      authFetch('http://localhost:3000/pokemon/mine', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
        .then(res => res.json())
        .then((data) => {
          if (Array.isArray(data)) {
            dispatch(setCaught(data.map((p: any) => p.pokemonName)));
          }
        });
    } catch (err) {
      setError('Failed to update status');
    } finally {
      setActionLoading(false);
    }
  };

  if (error) return <div className="mt-10 text-center text-red-500">{error}</div>;
  if (!details) return null;

  return (
    <div className="max-w-md mx-auto mt-10 p-4 border rounded shadow">
      <h2 className="text-2xl mb-2 capitalize">{details.name}</h2>
      <img src={details.sprites.front_default} alt={details.name} className="mx-auto mb-4" />
      <div className="mb-2">Weight: {details.weight}</div>
      <div className="mb-2">Height: {details.height}</div>
      <div className="mb-2">
        Abilities:
        <ul className="list-disc ml-6">
          {details.abilities
            .filter((a: any) => !a.is_hidden)
            .map((a: any) => (
              <li key={a.ability.name}>{a.ability.name}</li>
            ))}
        </ul>
      </div>
      <button
        onClick={handleCatchRelease}
        className={`mt-4 px-4 py-2 rounded w-full ${isCaught ? 'bg-red-500' : 'bg-green-500'} text-white`}
        disabled={actionLoading}
      >
        {actionLoading ? (isCaught ? 'Releasing...' : 'Catching...') : (isCaught ? 'Release' : 'Catch')}
      </button>
      {isCaught && <div className="mt-2 text-green-600">You have caught this Pokémon!</div>}
    </div>
  );
};

export default PokemonDetail;
