import React, { useState } from 'react';
import Header from './Header';
import Counter from './Counter';
import AutoTimer from './AutoTimer';
import s from './compteur.module.css';

// Page /compteur : le compteur de la Seance 5 (useState, useEffect et les 3 defis)
export default function Compteur() {
  const [showTimer, setShowTimer] = useState(true);

  return (
    <div className={s.page}>
      <div className={s['app-container']}>
        {/* 1. Composant type recevant des props */}
        <Header
          titre="Mon Super Compteur React"
          sousTitre="Séance 5 : Maîtrise fondamentale des Hooks useState et useEffect"
        />

        {/* 2. Composant Compteur avec état et persistance */}
        <Counter />

        {/* 3. Bouton pour monter / démonter le timer (tester le cleanup de useEffect) */}
        <div style={{ textAlign: 'center', marginTop: '16px' }}>
          <button
            className={`${s['btn']} ${s['btn-reset']}`}
            style={{ fontSize: '0.85rem', padding: '6px 12px' }}
            onClick={() => setShowTimer(!showTimer)}
          >
            {showTimer ? 'Masquer le Chronomètre' : 'Afficher le Chronomètre'}
          </button>
        </div>

        {showTimer && <AutoTimer />}
      </div>
    </div>
  );
}
