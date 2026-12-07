import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { RootState } from '@/app/store';
import type { Movie } from '@/features/movies/api/moviesApi.types';

export type MovieSpecific = Omit<Movie, 'backdrop_path'>;
type MovieFavorites = Record<number, MovieSpecific>;
type MovieState = { favorites: MovieFavorites };

const getInitialFavorites = (): MovieFavorites => {
  const favorites = localStorage.getItem('favorites');

  if (favorites === null) {
    return {};
  } else {
    return JSON.parse(favorites);
  }
};

const initialState: MovieState = { favorites: getInitialFavorites() };

const favoriteSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite(state, action: PayloadAction<MovieSpecific>) {
      const key = Object.hasOwn(state.favorites, action.payload.id);
      if (key) {
        delete state.favorites[action.payload.id];
      } else {
        state.favorites[action.payload.id] = action.payload;
      }
    },
  },
});

export const favoriteReducer = favoriteSlice.reducer;
export const { toggleFavorite } = favoriteSlice.actions;
export const selectFavorite = (state: RootState) => state.favorite.favorites;
