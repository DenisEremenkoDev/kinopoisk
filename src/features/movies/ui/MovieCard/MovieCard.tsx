import { Link } from 'react-router-dom';
import { getImageUrl } from '@/common/utils/getImageUrl';
import noPoster from '@/assets/noPoster.jpeg';
import { getRatingColor } from '@/common/utils/getRatingColor';
import s from './MovieCard.module.css';
import { useAppDispatch } from '@/common/hooks/useAppDispatch';
import {
  type MovieSpecific,
  selectFavorite,
  toggleFavorite,
} from '@/features/favorites/favoriteSlice';
import { useAppSelector } from '@/common/hooks/useAppSelector';

type Props = {
  movie: MovieSpecific;
};

export const MovieCard = ({ movie }: Props) => {
  const posterUrl = getImageUrl(movie.poster_path);
  const dispatch = useAppDispatch();
  const favorite = useAppSelector(selectFavorite);

  const isFavorite = Object.hasOwn(favorite, movie.id);

  const likeHandler = (e: React.MouseEvent) => {
    e.preventDefault();
    dispatch(toggleFavorite(movie));
  };

  const color = getRatingColor(movie.vote_average);

  return (
    <Link to={`/movie/${movie.id}`} className={s.card}>
      <div className={s.wrapper}>
        {posterUrl ? (
          <img alt={movie.title} src={posterUrl} />
        ) : (
          <img src={noPoster} alt={movie.title} />
        )}
        <span className={color === 'red' ? s.red : color === 'yellow' ? s.yellow : s.green}>
          {movie.vote_average.toFixed(1)}
        </span>

        <button type="button" onClick={likeHandler} className={isFavorite ? s.favorite : ''}>
          {isFavorite ? '❤️' : '🤍'}
        </button>
      </div>
      <h3>{movie.title}</h3>
    </Link>
  );
};
