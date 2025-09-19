import React, { useState } from 'react';
import LoadingSpinner from '../components/LoadingSpinner';
import { loginStart, loginSuccess, loginFailure } from '../store/authSlice';
import type { RootState } from '../store';
import { useAppDispatch, useAppSelector } from 'src/store/hooks';

const Register: React.FC = () => {
  const dispatch = useAppDispatch();
  const loading = useAppSelector(state => state.auth.loading);
  const error = useAppSelector(state => state.auth.error);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(loginStart());
    try {
      const res = await fetch('http://localhost:3000/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, email, password }),
      });
      if (!res.ok) throw new Error('Registration failed');
      const data = await res.json();
      dispatch(loginSuccess({ token: data.access_token, user: data.user }));
      // Optionally redirect here
    } catch (err: any) {
      dispatch(loginFailure(err.message));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-sm mx-auto mt-10 p-4 border rounded shadow">
      <h2 className="text-xl mb-4">Register</h2>
      <input
        type="text"
        placeholder="Username"
        value={username}
        onChange={e => setUsername(e.target.value)}
        className="block w-full mb-2 p-2 border rounded"
        required
      />
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        className="block w-full mb-2 p-2 border rounded"
        required
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={e => setPassword(e.target.value)}
        className="block w-full mb-2 p-2 border rounded"
        required
      />
      <button
        type="submit"
        className="bg-green-500 text-white px-4 py-2 rounded w-full flex items-center justify-center"
        disabled={loading}
      >
        {loading ? <LoadingSpinner text="Registering..." /> : 'Register'}
      </button>
      {error && <div className="text-red-500 mt-2">{error}</div>}
    </form>
  );
};

export default Register;
