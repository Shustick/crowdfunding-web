import { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';

import { Header } from './components/Header';
import { Cart } from '../components/Cart/Cart';

import styles from './Layout.module.scss';

export const Layout = () => {
  const { pathname } = useLocation();

  const [isCartOpen, setIsCartOpen] = useState(false);

  const isHomePage = pathname === '/';

  return (
    <div className={`${styles.layout} ${isHomePage ? styles.homeLayout : ''}`}>
      <Header onCartClick={() => setIsCartOpen(true)} />

      <main className={styles.main}>
        <Outlet />
      </main>

      <Cart isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </div>
  );
};
