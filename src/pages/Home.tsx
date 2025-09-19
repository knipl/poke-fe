import React, { useEffect, useState } from 'react';
import { useNavigate, useLoaderData } from 'react-router-dom';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAppDispatch, useAppSelector } from 'src/store/hooks';
import { setList, setSelectedType, setSearchTerm, setCaught } from '../store/pokemonSlice';
import { setShowOnlyCaught } from '../store/uiSlice';

const Home: React.FC = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const pokemonList = useAppSelector(state => state.pokemon.list);
  const selectedType = useAppSelector(state => state.pokemon.selectedType);
  const searchTerm = useAppSelector(state => state.pokemon.searchTerm);
  const showOnlyCaught = useAppSelector(state => state.ui.showOnlyCaught);
  const caught = useAppSelector(state => state.pokemon.caught);
  const loaderData = useLoaderData() as { types: string[]; caught: any[] };
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Cache types and caught Pokémon in global state on mount
  useEffect(() => {
    dispatch(setCaught(loaderData.caught.map((p: any) => p.pokemonName)));
  }, [dispatch, loaderData.caught]);

  const types = loaderData.types;


  // Fetch Pokémon by type
  useEffect(() => {
    if (!selectedType) return;
    setLoading(true);
    fetch(`https://pokeapi.co/api/v2/type/${selectedType}`)
      .then(res => res.json())
      .then(data => {
        const names = data.pokemon.map((p: any) => p.pokemon.name);
        dispatch(setList(names));
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to fetch Pokémon');
        setLoading(false);
      });
  }, [selectedType, dispatch]);

  // Filter Pokémon
  const filteredList = pokemonList.filter((name: string) =>
    name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (!showOnlyCaught || caught.includes(name))
  );

  return (
    <div className="max-w-2xl mx-auto mt-10 p-4">
      <h2 className="text-2xl mb-4">Pokémon List</h2>
      {error && <div className="text-red-500 mb-2">{error}</div>}
      <div className="mb-4 flex gap-2">
        <select
          value={selectedType}
          onChange={e => dispatch(setSelectedType(e.target.value))}
          className="p-2 border rounded"
        >
          <option value="">Select type</option>
          {types.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
        <input
          type="text"
          placeholder="Search Pokémon"
          value={searchTerm}
          onChange={e => dispatch(setSearchTerm(e.target.value))}
          className="p-2 border rounded flex-1"
        />
        <label className="flex items-center gap-1">
          <input
            type="checkbox"
            checked={showOnlyCaught}
            onChange={e => dispatch(setShowOnlyCaught(e.target.checked))}
          />
          Only my Pokémon
        </label>
      </div>
      {loading ? (
        <LoadingSpinner text="Loading Pokémon..." />
      ) : (
        <ul className="grid grid-cols-2 gap-2">
          {filteredList.map(name => (
            <li
              key={name}
              className={`p-2 border rounded cursor-pointer flex items-center gap-2 transition duration-150 ease-in-out ${caught.includes(name) ? 'border-green-500' : ''} hover:bg-blue-100 hover:scale-105 hover:shadow-md`}
              onClick={() => navigate(`/pokemon/${name}`)}
            >
              {caught.includes(name) && (
                <img src="/pokeball.svg" alt="Caught" className="h-5 w-5 inline" />
              )}
              <span>{name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Home;
