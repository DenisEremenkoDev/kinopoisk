import {baseApi} from '@/app/baseApi';
import type {MovieCategoryParams, MovieSearch, MoviesResponse} from '@/features/movies/api/moviesApi.types';

export const moviesApi = baseApi.injectEndpoints({
    endpoints: (build) => ({
        movieCategory: build.query<MoviesResponse, MovieCategoryParams>({
            query: ({category, page}) => `movie/${category}?page=${page}`,
        }),
        searchMovie: build.query<MoviesResponse, MovieSearch>({
            query: ({search, page}) => `search/movie?query=${encodeURIComponent(search)}&page=${page}`
        })
    }),
});

export const {useMovieCategoryQuery, useSearchMovieQuery} = moviesApi;
