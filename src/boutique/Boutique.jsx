import { useContext } from 'react';
import { ThemeContext } from '../context/ThemeContext';
import Navbar from './Navbar';
import ProductList from './ProductList';
import Cart from './Cart';
import NotificationToast from './NotificationToast';
import s from './boutique.module.css';

// Page /boutique : l'application TechStore de la Seance 6 (theme useContext + panier Redux)
export default function Boutique() {
  const { theme } = useContext(ThemeContext);

  // La classe "dark" choisit les couleurs du theme sombre (boutique.module.css)
  return (
    <div className={theme === 'dark' ? `${s.app} ${s.dark}` : s.app}>
      <Navbar />
      <main className={s.page}>
        <ProductList />
        <Cart />
      </main>
      <NotificationToast />
    </div>
  );
}
