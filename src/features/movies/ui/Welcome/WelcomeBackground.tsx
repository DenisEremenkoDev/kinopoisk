import type { Movie } from '@/features/movies/api/moviesApi.types';
import { useState } from 'react';
import { getImageUrl } from '@/common/utils/getImageUrl';
import s from '@/features/movies/ui/Welcome/Welcome.module.css';

type Props = {
  movies: Movie[];
};
export const WelcomeBackground = ({ movies }: Props) => {
  const [selectedMovie] = useState(() => {
    const randomIndex = Math.floor(Math.random() * movies.length);
    return movies[randomIndex];
  });
  const imageUrl = getImageUrl(selectedMovie.backdrop_path, 'w1280');

  return (
    <div
      className={s.box}
      style={
        imageUrl
          ? {
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0) 0%, #121212 80%), url(${imageUrl})`,
            }
          : undefined
      }
    />
  );
};
