import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { hideToast } from '../redux/uiSlice';
import s from './boutique.module.css';

// Defi 3 (S6) : notification verte affichee 3 secondes
export default function NotificationToast() {
  const { message, visible } = useSelector((state) => state.ui);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!visible) return;
    const timer = setTimeout(() => dispatch(hideToast()), 3000);
    return () => clearTimeout(timer); // un nouvel ajout relance les 3 secondes
  }, [visible, message, dispatch]);

  if (!visible) return null;
  return <div className={s.toast}>{message}</div>;
}
