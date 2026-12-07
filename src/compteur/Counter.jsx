import React, { useState, useEffect } from 'react';
import s from './compteur.module.css';

export default function Counter() {
  // 1. Valeur du compteur (initialisee depuis localStorage ou 0)
  const [count, setCount] = useState(() => {
    const saved = localStorage.getItem('mon_compteur_valeur');
    return saved !== null ? parseInt(saved, 10) : 0;
  });

  // 2. Pas d'incrémentation (1, 2, 5, 10)
  const [step, setStep] = useState(1);

  // 3. Variables d'état simples : message et nombre total de clics
  const [message, setMessage] = useState('Aucun clic pour le moment');
  const [totalClics, setTotalClics] = useState(0);

  // 4. Historique simple (liste d'actions simples)
  // Défi 2 : restauré depuis localStorage (chaîne JSON relue avec JSON.parse)
  const [historique, setHistorique] = useState(() => {
    const sauvegarde = localStorage.getItem('mon_compteur_historique');
    return sauvegarde !== null ? JSON.parse(sauvegarde) : [];
  });

  // Défi 1 : bornes limites du compteur
  const MAX = 50;
  const MIN = -50;

  // ============================================================================
  // 🔄 Hook useEffect n°1 : Synchroniser le titre de l'onglet du navigateur
  // ============================================================================
  useEffect(() => {
    document.title = 'Compteur : ' + count;
  }, [count]);

  // ============================================================================
  // 💾 Hook useEffect n°2 : Sauvegarder automatiquement dans le localStorage
  // ============================================================================
  useEffect(() => {
    localStorage.setItem('mon_compteur_valeur', count.toString());
  }, [count]);

  // ============================================================================
  // 💾 Défi 2 : Sauvegarder l'historique dans le localStorage (sérialisé en JSON)
  // ============================================================================
  useEffect(() => {
    localStorage.setItem('mon_compteur_historique', JSON.stringify(historique));
  }, [historique]);

  // Gestionnaire d'Incrémentation avec variables simples
  const handleIncrement = () => {
    const nouveauCompte = count + step;
    // Défi 1 : on empêche l'opération si la valeur dépasserait 50
    if (nouveauCompte > MAX) {
      setMessage('Seuil maximal de 50 atteint !');
      return;
    }
    setCount(nouveauCompte);
    setMessage('Ajout de ' + step);
    setTotalClics(totalClics + 1);

    // Ajout simple dans le tableau avec l'opérateur spread [...]
    const action = '+' + step;
    setHistorique([...historique, action]);
  };

  // Gestionnaire de Décrémentation
  const handleDecrement = () => {
    const nouveauCompte = count - step;
    // Défi 1 : même logique pour la borne inférieure de -50
    if (nouveauCompte < MIN) {
      setMessage('Seuil minimal de -50 atteint !');
      return;
    }
    setCount(nouveauCompte);
    setMessage('Retrait de ' + step);
    setTotalClics(totalClics + 1);

    const action = '-' + step;
    setHistorique([...historique, action]);
  };

  // Gestionnaire de Réinitialisation
  const handleReset = () => {
    setCount(0);
    setMessage('Remise a zero');
    setTotalClics(totalClics + 1);
    setHistorique([]);
  };

  // ============================================================================
  // ⌨️ Défi 3 : Contrôle au clavier (flèches haut / bas) avec nettoyage
  // ============================================================================
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowUp') handleIncrement();
      if (e.key === 'ArrowDown') handleDecrement();
    };
    window.addEventListener('keydown', handleKeyDown);

    // Nettoyage : on détache l'écouteur avant le prochain effet ou au démontage
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [handleIncrement, handleDecrement]); // les gestionnaires lisent les valeurs actuelles (count, step...)

  // Style dynamique selon le signe du compteur
  const getStyleClass = () => {
    if (count > 0) return `${s['counter-display']} ${s['positive']}`;
    if (count < 0) return `${s['counter-display']} ${s['negative']}`;
    return `${s['counter-display']} ${s['zero']}`;
  };

  return (
    <div className={s['counter-card']}>
      <div className={getStyleClass()}>{count}</div>

      <div className={s['btn-group']}>
        <button className={`${s['btn']} ${s['btn-dec']}`} onClick={handleDecrement}>
          -{step}
        </button>
        <button className={`${s['btn']} ${s['btn-reset']}`} onClick={handleReset}>
          Reset
        </button>
        <button className={`${s['btn']} ${s['btn-inc']}`} onClick={handleIncrement}>
          +{step}
        </button>
      </div>

      <div className={s['step-control']}>
        <label htmlFor="step-select">Pas d'incrémentation :</label>
        <select
          id="step-select"
          value={step}
          onChange={(e) => setStep(parseInt(e.target.value, 10))}
        >
          <option value="1">1</option>
          <option value="2">2</option>
          <option value="5">5</option>
          <option value="10">10</option>
        </select>
      </div>

      <div
        style={{
          marginTop: '20px',
          textAlign: 'left',
          background: '#f8fafc',
          padding: '14px',
          borderRadius: '8px',
          border: '1px solid #e2e8f0',
          fontSize: '0.9rem'
        }}
      >
        <p style={{ marginBottom: '6px' }}>
          📢 <strong>Dernière action :</strong> {message}
        </p>
        <p style={{ marginBottom: '6px' }}>
          🔢 <strong>Nombre total de clics :</strong> {totalClics}
        </p>
        {historique.length > 0 && (
          <p>
            📜 <strong>Historique simple :</strong> {historique.join(', ')}
          </p>
        )}
      </div>
    </div>
  );
}
