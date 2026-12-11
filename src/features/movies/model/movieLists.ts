export const movieLists = {
  Popular: 'popular',
  TopRated: 'top_rated',
  Upcoming: 'upcoming',
  NowPlaying: 'now_playing',
} as const;

export const movieListsDisplay: Record<MovieListsType, string> = {
  popular: 'Popular',
  top_rated: 'Top Rated',
  upcoming: 'Upcoming',
  now_playing: 'Now Playing',
};

export type MovieListsType = (typeof movieLists)[keyof typeof movieLists];
