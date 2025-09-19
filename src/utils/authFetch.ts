import store from '../store';
import { logout } from '../store/authSlice';

export async function authFetch(url: string, options: RequestInit = {}, navigate?: (path: string) => void) {
  const res = await fetch(url, options);
  if (res.status === 401) {
    localStorage.removeItem('token');
    store.dispatch(logout());
    if (navigate) navigate('/login');
    throw new Error('Unauthorized');
  }
  return res;
}
