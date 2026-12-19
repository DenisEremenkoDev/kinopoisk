import {useSearchParams} from "react-router-dom";
import {useSearchMovieQuery} from "@/features/movies/api/moviesApi";
import {MovieCard} from "@/features/movies/ui/MovieCard/MovieCard";
import {Pagination} from "@/common/components/Pagination/Pagination";
import {SearchForm} from "@/features/movies/ui/Welcome/SearchForm"; 

export const SearchPage = () => {

    const [searchParams, setSearchParams] = useSearchParams()
    const search = searchParams.get('query')?.trim() ?? '';


    const rawPage = Number(searchParams.get('page'));
    const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

    const searchMovie = useSearchMovieQuery({search, page}, {skip: !search})
    const movies = searchMovie.data

    const handlePageChange = (newPage: number) => {
        setSearchParams((prev) => {
            const next = new URLSearchParams(prev);
            next.set('page', String(newPage));
            return next;
        });
    };

    const content = () => {
        if (!search) {
            return <span>Enter a movie title to start searching.</span>
        } else if (!movies) {
            return (
                <span>Loading...</span>
            )
        } else if (movies.total_results === 0) {
            return <>
                <h2>Results for "{search}"</h2>
                <span>No matches found for '{search}'</span>
            </>
        } else {
            return <>
                <h2>Results for "{search}"</h2>
                {movies.results.map((movie) => (
                    <MovieCard movie={movie} key={movie.id}/>
                ))}
                <Pagination page={page} totalPages={movies.total_pages}
                             onPageChange={handlePageChange}/>

            </>
        }
    }

    return (
        <div className={'content'}>

            <h1>Search Results</h1>
            <SearchForm/>
            {content()}
        </div>
    );
};