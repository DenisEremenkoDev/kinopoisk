export const movieSort = {
  PopularityAsc: 'popularity.asc',
  PopularityDesc: 'popularity.desc',
  RatingAsc: 'vote_average.asc',
  RatingDesc: 'vote_average.desc',
  ReleaseDateAsc: 'primary_release_date.asc',
  ReleaseDateDesc: 'primary_release_date.desc',
  TitleAZ: 'title.asc',
  TitleZA: 'title.desc',
} as const;

export const movieSortDisplay: Record<MovieSortType, string> = {
  'popularity.desc': 'Popularity ↓',
  'popularity.asc': 'Popularity ↑',
  'vote_average.asc': 'Rating ↑',
  'vote_average.desc': 'Rating ↓',
  'primary_release_date.asc': 'Release Date ↑',
  'primary_release_date.desc': 'Release Date ↓',
  'title.asc': 'Title A-Z',
  'title.desc': 'Title Z-A',
};

export type MovieSortType = (typeof movieSort)[keyof typeof movieSort];
