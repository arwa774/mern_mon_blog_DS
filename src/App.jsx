import React from 'react';
import { Routes, Route } from 'react-router-dom';
import RootLayout from './layouts/RootLayout';
import ProtectedRoute from './components/ProtectedRoute';
import Accueil from './pages/Accueil';
import ArticleList from './pages/ArticleList';
import ArticleDetail from './pages/ArticleDetail';
import ArticleCreate from './pages/ArticleCreate';
import Login from './pages/Login';
import Register from './pages/Register';
import NotFound from './pages/NotFound';
import Boutique from './boutique/Boutique';
import Compteur from './compteur/Compteur';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<RootLayout />}>
        <Route index element={<Accueil />} />
        <Route path="articles" element={<ArticleList />} />
        <Route path="articles/:id" element={<ArticleDetail />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route
          path="nouveau"
          element={
            <ProtectedRoute>
              <ArticleCreate />
            </ProtectedRoute>
          }
        />
        {/* Seance 5 : compteur (useState, useEffect) */}
        <Route path="compteur" element={<Compteur />} />
        {/* Seance 6 : boutique TechStore (theme + panier Redux) */}
        <Route path="boutique" element={<Boutique />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
