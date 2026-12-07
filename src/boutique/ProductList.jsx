import { useDispatch } from 'react-redux';
import { addItem } from '../redux/cartSlice';
import { showToast } from '../redux/uiSlice';
import { products } from '../data/products';
import s from './boutique.module.css';

export default function ProductList() {
  const dispatch = useDispatch();

  return (
    <section className={s.card}>
      <h2>Catalogue</h2>
      {products.map((product) => (
        <div key={product.id} className={s.ligne}>
          <span>{product.name} <span className={s.prix}>{product.price} DT</span></span>
          {/* Le bouton envoie une action au store */}
          <button
            className={s.principal}
            onClick={() => {
              dispatch(addItem(product));
              dispatch(showToast(product.name + ' ajouté au panier')); // Defi 3 (S6)
            }}
          >
            + Ajouter
          </button>
        </div>
      ))}
    </section>
  );
}
