import { useMovieCategoryQuery } from '@/features/movies/api/moviesApi';
import { movieLists } from '@/features/movies/model/movieLists';
import s from './Welcome.module.css';
import { WelcomeBackground } from '@/features/movies/ui/Welcome/WelcomeBackground';
import { SearchForm } from '@/features/movies/ui/Welcome/SearchForm';

export const Welcome = () => {
  const moviesPopular = useMovieCategoryQuery(movieLists.Popular);

  const filteredMovies = moviesPopular.data?.results.filter((m) => m.backdrop_path) ?? [];

  return (
    <div className={s.welcome}>
      <div className={s.search}>
        <div className="container">
          <h1>Welcome</h1>
          <p>Browse highlighted titles from TMDB</p>
          <SearchForm />
        </div>
      </div>

      <div>
        {filteredMovies.length === 0 ? (
          <div className={s.box}></div>
        ) : (
          <WelcomeBackground movies={filteredMovies} />
        )}
      </div>
    </div>
  );
};
