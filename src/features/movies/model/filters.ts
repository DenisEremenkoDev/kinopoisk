import { movieSort, type MovieSortType } from '@/features/movies/model/movieSort';

export type Filters = {
  sortBy: MovieSortType;
  ratingFrom: number;
  ratingTo: number;
  genres: number[];
  page: number;
};

export const initialFilters: Filters = {
  sortBy: movieSort.PopularityDesc,
  ratingFrom: 0.0,
  ratingTo: 10.0,
  genres: [],
  page: 1,
};
