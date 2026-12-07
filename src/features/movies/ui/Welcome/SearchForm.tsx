import { type ChangeEvent, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import s from './SearchForm.module.css';

export const SearchForm = () => {
  const [textSearch, setTextSearch] = useState('');
  const navigate = useNavigate();

  const valueHandler = (e: ChangeEvent<HTMLInputElement>) => {
    setTextSearch(e.target.value);
  };

  const buttonHandler = () => {
    const trimText = textSearch.trim();
    navigate(`/search?query=${encodeURIComponent(trimText)}`);
  };

  const disabledButton = textSearch.trim().length === 0;

  return (
    <div className={s.indent}>
      <input
        className={s.input}
        value={textSearch}
        placeholder={'Search for a movie'}
        onChange={(e) => valueHandler(e)}
      />
      <button className={s.button} onClick={buttonHandler} disabled={disabledButton}>
        Search
      </button>
    </div>
  );
};
