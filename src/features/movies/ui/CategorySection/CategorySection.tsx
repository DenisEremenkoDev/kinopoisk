import { type MovieListsType } from '@/features/movies/model/movieLists';
import { Link } from 'react-router-dom';
import { MovieCard } from '@/features/movies/ui/MovieCard/MovieCard';
import { useMovieCategoryQuery } from '@/features/movies/api/moviesApi';
import s from './CategorySection.module.css';

type Props = {
  header: string;
  category: MovieListsType;
};

export const CategorySection = ({ header, category }: Props) => {
  const movies = useMovieCategoryQuery({ category, page: 1 });
  const cardsSlice = movies.data?.results.slice(0, 6);

  return (
    <div className={s.section}>
      <div className={s.wrapper}>
        <h2>{header}</h2>
        <Link className={s.link} to={`/category?category=${category}`}>
          View More
        </Link>
      </div>
      <div className={s.list}>
        {cardsSlice ? (
          cardsSlice.map((card) => {
            return <MovieCard movie={card} key={card.id} />;
          })
        ) : (
          <span>Loading...</span>
        )}
      </div>
    </div>
  );
};
