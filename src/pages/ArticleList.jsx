import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function ArticleList() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Defi 2 (S7) : filtre par categorie en memoire (aucun nouvel appel au serveur)
  const [activeCategory, setActiveCategory] = useState('All');

  useEffect(() => {
    async function fetchArticles() {
      try {
        const res = await api.get('/articles');
        setArticles(res.data);
      } catch (err) {
        setError('Serveur Express injoignable (port 5000).');
      } finally {
        setLoading(false);
      }
    }
    fetchArticles();
  }, []);

  if (loading) return <p style={{ padding: '30px', textAlign: 'center' }}>Chargement des articles...</p>;
  if (error) return <div style={{ background: '#fef2f2', color: '#b91c1c', padding: '16px', borderRadius: '8px' }}>{error}</div>;

  const categories = ['All', ...new Set(articles.map((a) => a.categorie))];
  const visibles = activeCategory === 'All' ? articles : articles.filter((a) => a.categorie === activeCategory);

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
        <h2 style={{ fontSize: '1.7rem', fontWeight: 'bold' }}>Catalogue Public ({articles.length})</h2>
        <Link to="/nouveau" className="btn-primary">+ Publier (Prive)</Link>
      </div>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
        {categories.map((cat) => (
          <button
            key={cat}
            className={activeCategory === cat ? 'filter-btn active' : 'filter-btn'}
            onClick={() => setActiveCategory(cat)}
          >
            {cat === 'All' ? 'Toutes' : cat}
          </button>
        ))}
      </div>

      <div className="card-grid">
        {visibles.map((art) => (
          <div key={art.id} className="card">
            <div>
              <span className="badge">{art.categorie}</span>
              <h3 style={{ fontSize: '1.2rem', margin: '10px 0 6px' }}>{art.titre}</h3>
              <p style={{ fontSize: '0.85rem', color: '#64748b' }}>Auteur : {art.auteur}</p>
              <p style={{ marginTop: '10px', color: '#334155' }}>{art.contenu}</p>
            </div>
            <div style={{ marginTop: '16px', paddingTop: '12px', borderTop: '1px solid #f1f5f9' }}>
              <Link to={`/articles/${art.id}`} style={{ color: '#2563eb', fontWeight: '600', textDecoration: 'none' }}>
                Lire le detail &rarr;
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
