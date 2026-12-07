import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem, removeItem, clearCart, applyPromoCode } from '../redux/cartSlice';
import s from './boutique.module.css';

export default function Cart() {
  // Les valeurs viennent du store Redux
  const { items, totalPrice, discountPercent } = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const [code, setCode] = useState(''); // Defi 2 (S6) : texte du champ code promo

  return (
    <section className={s.card}>
      <h2>Mon panier</h2>
      {items.length === 0 && <p className={s.vide}>Le panier est vide.</p>}

      {items.map((item) => (
        <div key={item.id} className={s.ligne}>
          <span>{item.name} <span className={s.prix}>x {item.quantity}</span></span>
          <span>
            <button onClick={() => dispatch(removeItem(item.id))}>-</button>
            <button onClick={() => dispatch(addItem(item))}>+</button>
          </span>
        </div>
      ))}

      <p className={s.total}>Total : {totalPrice} DT</p>

      {/* Defi 2 (S6) : code promo POLY2027 = 20 % de remise */}
      <p>
        <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Code promo" />
        <button onClick={() => dispatch(applyPromoCode(code.trim()))}>Appliquer</button>
      </p>
      {discountPercent > 0 && (
        <p className={s.remise}>
          Total remisé (-{discountPercent} %) : {totalPrice * (1 - discountPercent / 100)} DT
        </p>
      )}

      <button onClick={() => dispatch(clearCart())}>Vider le panier</button>
    </section>
  );
}
