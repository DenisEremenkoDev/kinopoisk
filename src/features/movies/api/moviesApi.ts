import { baseApi } from '@/app/baseApi';
import type {
  GenresResponse,
  MovieCategoryParams,
  MovieSearch,
  MoviesResponse,
} from '@/features/movies/api/moviesApi.types';
import type { Filters } from '@/features/movies/model/filters';

export const moviesApi = baseApi.injectEndpoints({
  endpoints: (build) => ({
    movieCategory: build.query<MoviesResponse, MovieCategoryParams>({
      query: ({ category, page }) => `movie/${category}?page=${page}`,
    }),
    searchMovie: build.query<MoviesResponse, MovieSearch>({
      query: ({ search, page }) => `search/movie?query=${encodeURIComponent(search)}&page=${page}`,
    }),
    discoverMovies: build.query<MoviesResponse, Filters>({
      query: (filters) =>
        `discover/movie?sort_by=${filters.sortBy}&vote_average.gte=${filters.ratingFrom}&vote_average.lte=${filters.ratingTo}&with_genres=${filters.genres.join(',')}&page=${filters.page}`,
    }),
    genresFilter: build.query<GenresResponse, void>({
      query: () => `genre/movie/list`,
    }),
  }),
});

export const { useMovieCategoryQuery, useSearchMovieQuery, useDiscoverMoviesQuery,useGenresFilterQuery } = moviesApi;
