import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { User } from '../../api/types';

interface FavoritesState {
  items: User[];
}

const initialState: FavoritesState = { items: [] };

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<User>) {
      const idx = state.items.findIndex((u) => u.id === action.payload.id);
      if (idx === -1) state.items.push(action.payload);
      else state.items.splice(idx, 1);
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
