import {useSearchParams} from "react-router-dom";
import {movieLists, type MovieListsType} from "@/features/movies/model/movieLists";
import {useMovieCategoryQuery} from "@/features/movies/api/moviesApi";
import {MovieCard} from "@/features/movies/ui/MovieCard/MovieCard";
import {Pagination} from "@/common/components/Pagination/Pagination";
import s from "@/features/movies/ui/CategorySection/CategorySection.module.css";

export const CategoryPage = () => {

    const [searchParams, setSearchParams] = useSearchParams();

    const rawCategory = searchParams.get("category");
    const allowedCategories: string[] = Object.values(movieLists);
    const isAllowed = rawCategory !== null && allowedCategories.includes(rawCategory);
    const category = isAllowed ? (rawCategory as MovieListsType) : movieLists.Popular;


    const rawPage = Number(searchParams.get("page"))
    const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1

    const moviesRequest = useMovieCategoryQuery({category, page});
    const movies = moviesRequest.data

    const handlePageChange = (newPage: number) => {
        setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            next.set('page', String(newPage));
            return next;
        })
    };


    return (
        <div className={s.section}>
            <div className={s.list}>
                {movies ? movies.results.map((card) => {
                        return <MovieCard movie={card} key={card.id}/>
                    })
                    : <span>Loading...</span>
                }
            </div>
            <div>
                {movies && <Pagination page={page} totalPages={movies.total_pages} onPageChange={handlePageChange}/>}
            </div>
        </div>

    )
};
