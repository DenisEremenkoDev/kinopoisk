import { useMovieCategoryQuery } from '@/features/movies/api/moviesApi';
import { movieLists } from '@/features/movies/model/movieLists';
import s from './Welcome.module.css';
import { WelcomeBackground } from '@/features/movies/ui/Welcome/WelcomeBackground';

export const Welcome = () => {
  const moviesPopular = useMovieCategoryQuery(movieLists.Popular);
  if (!moviesPopular.data) return <div className={s.box}></div>;

  const filteredMovies = moviesPopular.data?.results.filter((m) => m.backdrop_path);

  return (
    <div>
      {filteredMovies.length === 0 ? (
        <div className={s.box}></div>
      ) : (
        <WelcomeBackground movies={filteredMovies} />
      )}
    </div>
  );
};
