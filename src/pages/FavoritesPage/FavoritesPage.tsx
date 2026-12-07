import { useAppSelector } from '@/common/hooks/useAppSelector';
import { selectFavorite } from '@/features/favorites/favoriteSlice';
import { MovieCard } from '@/features/movies/ui/MovieCard/MovieCard';
import s from './FavoritesPage.module.css';

export const FavoritesPage = () => {
  const favoritesMovie = useAppSelector(selectFavorite);
  const favoritesValues = Object.values(favoritesMovie);

  return (
    <div className={s.section}>
      <div className={s.wrapper}>
        <div className={'container'}>
          <h1>Favorites</h1>
          {favoritesValues.length === 0 ? (
            <p>Add movies to favorites to see them on this page.</p>
          ) : (
            <>
              <h2 className={s.subtitle}>Favorite Movies</h2>
              <div className={s.list}>
                {favoritesValues.map((movie) => {
                  return <MovieCard movie={movie} key={movie.id} />;
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
