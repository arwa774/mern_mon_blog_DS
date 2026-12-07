import { useContext } from 'react';
import { useSelector } from 'react-redux';
import { ThemeContext } from '../context/ThemeContext';
import s from './boutique.module.css';

export default function Navbar() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  // La valeur vient du store Redux
  const totalCount = useSelector((state) => state.cart.totalCount);

  return (
    <nav className={s.navbar}>
      <h1>TechStore</h1>
      <button onClick={toggleTheme}>
        {theme === 'light' ? 'Mode sombre' : 'Mode clair'}
      </button>
      <span className={s.badge}>Panier : {totalCount}</span>
    </nav>
  );
}
