import { baseApi } from '@/app/baseApi';
import type { MovieCategoryParams, MoviesResponse } from '@/features/movies/api/moviesApi.types';

export const moviesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    movieCategory: build.query<MoviesResponse, MovieCategoryParams>({
      query: ({ category, page }) => `movie/${category}?page=${page}`,
    }),
  }),
});

export const { useMovieCategoryQuery } = moviesApi;
