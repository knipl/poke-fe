import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import pokemonReducer from './pokemonSlice';
import uiReducer from './uiSlice';

const loggerMiddleware = storeAPI => next => action => {
  const result = next(action);
  console.log('[Redux State Change]', {
    action,
    nextState: storeAPI.getState(),
  });
  return result;
};

const store = configureStore({
  reducer: {
    auth: authReducer,
    pokemon: pokemonReducer,
    ui: uiReducer,
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware().concat(loggerMiddleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
export default store;
