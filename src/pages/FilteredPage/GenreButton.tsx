import s from '@/pages/FilteredPage/GenreButton.module.css'


type Props = {
    isActive: boolean;
    name: string,
    id: number,
    handleClickFilter: (id: number) => void;
};

export const GenreButton = ({isActive, name, handleClickFilter, id}: Props) => {
    return (
        <button onClick={() => handleClickFilter(id)} className={isActive ? s.active : ''}>{name}</button>
    );
};