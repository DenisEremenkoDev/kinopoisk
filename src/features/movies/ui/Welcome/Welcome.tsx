import { useMovieCategoryQuery } from '@/features/movies/api/moviesApi';
import { movieLists } from '@/features/movies/model/movieLists';
import s from './Welcome.module.css';
import { WelcomeBackground } from '@/features/movies/ui/Welcome/WelcomeBackground';
import { SearchForm } from '@/features/movies/ui/SearchForm/SearchForm';

export const Welcome = () => {
  const moviesPopular = useMovieCategoryQuery({ category: movieLists.Popular, page: 1 });
  const filteredMovies = moviesPopular.data?.results.filter((m) => m.backdrop_path) ?? [];

  return (
    <div className={s.welcome}>
      <div className={s.search}>
        <div className={`container ${s.content}`}>
          <h1 className={s.title}>Welcome</h1>
          <h2 className={s.subtitle}>Browse highlighted titles from TMDB</h2>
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
