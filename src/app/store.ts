import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '@/app/baseApi.ts';
import { themeReducer } from '@/features/theme/themeSlice';
import { favoriteReducer } from '@/features/favorites/favoriteSlice';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,
    theme: themeReducer,
    favorite: favoriteReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
