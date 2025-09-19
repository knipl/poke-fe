import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

interface PokemonState {
  list: any[];
  caught: string[];
  selectedType: string;
  searchTerm: string;
  loading: boolean;
  error: string | null;
}

const initialState: PokemonState = {
  list: [],
  caught: [],
  selectedType: '',
  searchTerm: '',
  loading: false,
  error: null,
};

const pokemonSlice = createSlice({
  name: 'pokemon',
  initialState,
  reducers: {
    setList(state, action: PayloadAction<any[]>) {
      state.list = action.payload;
    },
    setCaught(state, action: PayloadAction<string[]>) {
      state.caught = action.payload;
    },
    setSelectedType(state, action: PayloadAction<string>) {
      state.selectedType = action.payload;
    },
    setSearchTerm(state, action: PayloadAction<string>) {
      state.searchTerm = action.payload;
    },
    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
    setError(state, action: PayloadAction<string | null>) {
      state.error = action.payload;
    },
    resetPokemonState() {
      return initialState;
    },
  },
});

export const { setList, setCaught, setSelectedType, setSearchTerm, setLoading, setError, resetPokemonState } = pokemonSlice.actions;
export default pokemonSlice.reducer;
