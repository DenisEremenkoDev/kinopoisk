import {initialFilters} from "@/features/movies/model/filters";
import {useState} from "react";
import {useDiscoverMoviesQuery} from "@/features/movies/api/moviesApi";
import {MovieCard} from "@/features/movies/ui/MovieCard/MovieCard";
import {Pagination} from "@/common/components/Pagination/Pagination";
import s from '@/pages/FilteredPage/FilteredPage.module.css'

export const FilteredPage = () => {

    const [filters, setFilters] = useState(initialFilters)
    const filterMovie = useDiscoverMoviesQuery(filters)


    const handlePageChange = (newPage: number) => {
        setFilters((prev) => {
            return {...prev, page: newPage}
        })
    }

    return (
        <>
            <div></div>
            <div className={'container'}>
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

        </>
    )
}
