import { useState } from 'react';
import { NavLink } from 'react-router-dom';

import { useAppSelector } from '../../store/hooks';
import { CartIcon, ArrowIcon, BurgerIcon, CloseIcon } from '../../assets/icons';
import avatar from '../../assets/avatar.webp';

import styles from './Header.module.scss';

const NAV_LINKS = [
  { to: '/', label: 'Home', end: true },
  { to: '/locations', label: 'Locations' },
  { to: '/contacts', label: 'Contacts' },
  { to: '/invest', label: 'Invest' },
  { to: '/wallet', label: 'Wallet' },
];

interface HeaderProps {
  onCartClick: () => void;
}

export const Header = ({ onCartClick }: HeaderProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const cartCount = useAppSelector((state) => state.cart.items.length);

  return (
    <header className={styles.header}>
      <button
        type="button"
        className={styles.burgerButton}
        aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={isMenuOpen}
        aria-controls="header-navigation"
        onClick={() => setIsMenuOpen((prev) => !prev)}
      >
        {isMenuOpen ? <CloseIcon /> : <BurgerIcon />}
      </button>

      <nav
        id="header-navigation"
        className={`${styles.nav} ${isMenuOpen ? styles.navOpen : ''}`}
        aria-label="Main navigation"
      >
        {NAV_LINKS.map(({ to, label, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) => `${styles.link} ${isActive ? styles.activeLink : ''}`}
            onClick={() => setIsMenuOpen(false)}
          >
            {label}
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        className={styles.cartButton}
        aria-label={`Open cart, ${cartCount} plots`}
        aria-haspopup="dialog"
        aria-controls="cart-drawer"
        onClick={() => {
          setIsMenuOpen(false);
          onCartClick();
        }}
      >
        <CartIcon />

        {cartCount > 0 && (
          <span className={styles.cartCounter}>{cartCount > 99 ? '99+' : cartCount}</span>
        )}
      </button>

      <button type="button" className={styles.profileButton}>
        <img src={avatar} alt="avatar" className={styles.avatar} width="46" height="46" />

        <ArrowIcon />
      </button>
    </header>
  );
};
