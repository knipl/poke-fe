import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from 'src/store/hooks';
import { logout } from '../store/authSlice';
import { resetPokemonState } from '../store/pokemonSlice';
import { resetUIState } from '../store/uiSlice';

const MainMenu: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const token = useAppSelector(state => state.auth.token);

  const handleLogout = () => {
    dispatch(logout());
    dispatch(resetPokemonState());
    dispatch(resetUIState());
    localStorage.removeItem('token');
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow flex items-center px-4 py-2 mb-6">
      <div className="flex gap-4">
        <Link
          to="/"
          className={`px-3 py-1 rounded font-medium transition-colors duration-150 ${location.pathname === '/' ? 'bg-blue-500 text-white' : 'text-blue-700 hover:bg-blue-100'}`}
        >
          Home
        </Link>
        <Link
          to="/my-pokemon"
          className={`px-3 py-1 rounded font-medium transition-colors duration-150 ${location.pathname === '/my-pokemon' ? 'bg-blue-500 text-white' : 'text-blue-700 hover:bg-blue-100'}`}
        >
          My Pokémon
        </Link>
        {token ? (
          <button
            onClick={handleLogout}
            className="px-3 py-1 rounded font-medium text-blue-700 hover:bg-blue-100 transition-colors duration-150"
          >
            Logout
          </button>
        ) : (
          <Link
            to="/login"
            className={`px-3 py-1 rounded font-medium transition-colors duration-150 ${location.pathname === '/login' ? 'bg-blue-500 text-white' : 'text-blue-700 hover:bg-blue-100'}`}
          >
            Login
          </Link>
        )}
        <Link
          to="/register"
          className={`px-3 py-1 rounded font-medium transition-colors duration-150 ${location.pathname === '/register' ? 'bg-blue-500 text-white' : 'text-blue-700 hover:bg-blue-100'}`}
        >
          Register
        </Link>
      </div>
    </nav>
  );
};

export default MainMenu;
