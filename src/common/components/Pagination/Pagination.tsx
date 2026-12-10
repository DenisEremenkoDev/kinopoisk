type Props = {
    page: number
    totalPages: number
    onPageChange: (newPage: number) => void
}

export const Pagination = ({page, totalPages, onPageChange}: Props) => {
    return (
        <div>
            <button onClick={() => onPageChange(page - 1)}
                    type='button'
                    disabled={page <= 1}
            >Назад
            </button>
            <span> Страница {page} из {totalPages}</span>
            <button onClick={() => onPageChange(page + 1)}
                    type='button'
                    disabled={page >= totalPages}
            >Вперед
            </button>
        </div>
    );
};