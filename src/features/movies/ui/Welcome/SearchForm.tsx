import {type ChangeEvent, useEffect, useState} from 'react';
import {useNavigate, useSearchParams} from 'react-router-dom';
import s from './SearchForm.module.css';

export const SearchForm = () => {
    const [searchParams] = useSearchParams();
    const searchUrl = searchParams.get('query') ?? ''

    const [textSearch, setTextSearch] = useState(searchUrl);
    const navigate = useNavigate();

  useEffect(()=>{
      setTextSearch(searchUrl);
   }, [searchUrl]);

    const valueHandler = (e: ChangeEvent<HTMLInputElement>) => {
        if (e.target.value.trim() === '' && searchUrl) {
            navigate('/search');

        }
        setTextSearch(e.target.value);
    };

    const buttonHandler = () => {
        const trimText = textSearch.trim();
        if (trimText.length < 1) return;
        navigate(`/search?query=${encodeURIComponent(trimText)}`);
    };

    const disabledButton = textSearch.trim().length === 0;

    return (
        <div className={s.indent}>
            <input
                className={s.input}
                value={textSearch}
                placeholder={'Search for a movie'}
                type="search"
                onKeyDown={(e) => e.key === 'Enter' && buttonHandler()}
                onChange={(e) => valueHandler(e)}
            />
            <button className={s.button} onClick={buttonHandler} disabled={disabledButton}>
                Search
            </button>
        </div>
    );
};
