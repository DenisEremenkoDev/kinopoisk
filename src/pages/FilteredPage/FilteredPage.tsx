import {initialFilters} from "@/features/movies/model/filters";
import {useState} from "react";
import {useDiscoverMoviesQuery, useGenresFilterQuery} from "@/features/movies/api/moviesApi";
import {MovieCard} from "@/features/movies/ui/MovieCard/MovieCard";
import {Pagination} from "@/common/components/Pagination/Pagination";
import s from '@/pages/FilteredPage/FilteredPage.module.css'
import {movieSortDisplay, type MovieSortType} from "@/features/movies/model/movieSort";
import {GenreButton} from "@/pages/FilteredPage/GenreButton";

export const FilteredPage = () => {

    const [filters, setFilters] = useState(initialFilters)
    const filterMovie = useDiscoverMoviesQuery(filters)
    const genres = useGenresFilterQuery()
    const genresData = genres.data?.genres ?? []

    const handlePageChange = (newPage: number) => {
        setFilters((prev) => {
            return {...prev, page: newPage}
        })
    }

    const onChangeHandler = (newSort: MovieSortType) => {
        setFilters((prev) => {
            return {...prev, sortBy: newSort, page: 1}
        })
    }

    const handleClickFilter = (id: number) => {

        setFilters((prev) => {
            const isSelected = prev.genres.includes(id)
            if (isSelected) {
                const filterMovies = prev.genres.filter(movie => movie !== id)
                return {...prev, genres: filterMovies, page: 1}
            }
            return {...prev, genres: [...prev.genres, id], page: 1}
        })

    }

    return (
        <div className={'container'}>
            <div>
                <select value={filters.sortBy} onChange={(e) => onChangeHandler(e.target.value as MovieSortType)}>
                    {(Object.keys(movieSortDisplay) as MovieSortType[]).map(sortKey => (
                        <option key={sortKey} value={sortKey}>{movieSortDisplay[sortKey]}</option>
                    ))}
                </select>
                {genresData.map((gen) => (
                    <GenreButton key={gen.id} id={gen.id} name={gen.name} handleClickFilter={handleClickFilter}
                                 isActive={filters.genres.includes(gen.id)}/>
                ))
                }
            </div>
            <div>
                {filterMovie.data ? <div className={s.list}>
                        {filterMovie.data.results.map((m) => (
                            <MovieCard movie={m} key={m.id}/>))}
                        <div className={s.pagination}>
                            < Pagination page={filters.page} totalPages={filterMovie.data.total_pages}
                                         onPageChange={handlePageChange}/>
                        </div>

                    </div>
                    : <p>Loading...</p>
                }
            </div>

        </div>
    )
}
