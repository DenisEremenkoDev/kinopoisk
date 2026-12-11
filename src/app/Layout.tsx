import { Outlet, ScrollRestoration } from 'react-router-dom';
import { Header } from '@/common/components/Header/Header';
import { Footer } from '@/common/components/Footer/Footer';
import s from './Layout.module.css';
import { useAppSelector } from '@/common/hooks/useAppSelector';
import { selectThemeMode } from '@/features/theme/themeSlice';
import { useEffect } from 'react';
import { selectFavorite } from '@/features/favorites/favoriteSlice';

export const Layout = () => {
  const mode = useAppSelector(selectThemeMode);
  const favorites = useAppSelector(selectFavorite);

  useEffect(() => {
    document.documentElement.dataset.theme = mode;
    localStorage.setItem('theme', mode);
  }, [mode]);

  useEffect(() => {
    const favoritesStr = JSON.stringify(favorites);
    localStorage.setItem('favorites', favoritesStr);
  }, [favorites]);

  return (
    <div className={s.wrapper}>
      <Header />
      <main className={s.wrap}>
        <ScrollRestoration />
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};
