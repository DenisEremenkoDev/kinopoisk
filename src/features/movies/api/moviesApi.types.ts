import { z } from 'zod';
import { movieSchema, moviesResponseSchema } from '@/features/movies/model/movies.schemas';
import type { MovieListsType } from '@/features/movies/model/movieLists';

export type Movie = z.infer<typeof movieSchema>;
export type MoviesResponse = z.infer<typeof moviesResponseSchema>;
export type MovieCategoryParams = {
  category: MovieListsType;
  page: number;
};
export type MovieSearch = {
  search: string;
  page: number;
};
