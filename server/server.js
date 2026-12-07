import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import authRoutes from './routes/authRoutes.js';
import { protect } from './middleware/authMiddleware.js';
import aiRoutes from './routes/aiRoutes.js';
import Article from './models/Article.js';
import User from './models/User.js';

const app = express();
const PORT = process.env.PORT || 5000;

// MongoDB Atlas si MONGO_URI est renseigne dans .env, sinon stockage en memoire (TP local)
const useDb = Boolean(process.env.MONGO_URI);

app.disable('x-powered-by');

// CORS dynamique : autorise localhost en dev + l'URL Vercel en production
const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',').map((o) => o.trim());
app.use(cors({
  origin: (origin, cb) => {
    if (!origin || allowedOrigins.includes(origin)) return cb(null, true);
    cb(new Error('Origine bloquee par CORS_ORIGINS'));
  }
}));
app.use(express.json());

let articles = [
  {
    id: '1',
    titre: 'Architecture BFF : Proteger sa Cle Gemini cote Express',
    auteur: 'Dr. Abdelweheb GUEDDES',
    categorie: 'IA & Securite',
    contenu:
      'Une cle API LLM ne doit jamais figurer dans le code React. Le serveur Express agit comme proxy BFF authentifie par JWT afin d isoler GEMINI_API_KEY dans .env.'
  },
  {
    id: '2',
    titre: 'Deploiement Cloud MERN : Atlas, Render et Vercel',
    auteur: 'Equipe Polytech Sousse',
    categorie: 'DevOps',
    contenu:
      'Le passage en production decouple le bundle statique React (Vercel + vercel.json) de l API REST Express (Render + CORS_ORIGINS + /api/health).'
  }
];

// Sonde de disponibilite verifiee par Render a chaque deploiement
app.get('/api/health', (req, res) => {
  res.status(200).json({
    status: 'OK',
    database: process.env.MONGO_URI
      ? (mongoose.connection.readyState === 1 ? 'connected' : 'connecting')
      : 'memory-demo',
    uptimeSeconds: Math.floor(process.uptime())
  });
});

// Routeur Auth (deja fonctionnel depuis la Seance 8)
app.use('/api/auth', authRoutes);

// Routeur IA (/draft & /summarize)
app.use('/api/ai', aiRoutes);

// Express 4 ne capture pas les erreurs des fonctions async : on les renvoie en 500
const handle = (fn) => (req, res) => fn(req, res).catch((err) => res.status(500).json({ message: err.message }));

// CRUD Articles : lecture et ecriture dans MongoDB Atlas (ou en memoire sans MONGO_URI)
app.get('/api/articles', handle(async (req, res) => {
  const liste = useDb ? await Article.find().sort({ createdAt: -1 }) : articles;
  res.status(200).json(liste);
}));

app.get('/api/articles/:id', handle(async (req, res) => {
  const art = useDb
    ? (mongoose.isValidObjectId(req.params.id) ? await Article.findById(req.params.id) : null)
    : articles.find((a) => a.id === req.params.id);
  if (!art) return res.status(404).json({ message: 'Article introuvable.' });
  res.status(200).json(art);
}));

app.post('/api/articles', protect, handle(async (req, res) => {
  const { titre, categorie, contenu } = req.body;
  if (!titre || !contenu) return res.status(400).json({ message: 'Titre et contenu requis.' });
  const data = { titre, auteur: req.user.name, categorie: categorie || 'MERN', contenu };
  let created;
  if (useDb) {
    created = await Article.create(data);
  } else {
    created = { id: String(Date.now()), ...data };
    articles.unshift(created);
  }
  res.status(201).json(created);
}));

app.delete('/api/articles/:id', protect, handle(async (req, res) => {
  if (useDb) {
    if (mongoose.isValidObjectId(req.params.id)) await Article.findByIdAndDelete(req.params.id);
  } else {
    articles = articles.filter((a) => a.id !== req.params.id);
  }
  res.status(200).json({ message: 'Article supprime.' });
}));

// Premier demarrage sur une base vide : on y copie les 2 articles de depart et le compte de test
async function remplirBaseVide() {
  if ((await Article.countDocuments()) === 0) {
    await Article.insertMany(articles.map(({ id, ...a }) => a));
  }
  if (!(await User.findOne({ email: 'etudiant@polytecsousse.tn' }))) {
    await User.create({
      name: 'Etudiant Polytech',
      email: 'etudiant@polytecsousse.tn',
      password: await bcrypt.hash('mern2026', 10),
      role: 'author'
    });
  }
}

if (useDb) {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await remplirBaseVide();
    console.log(`MongoDB connecte (base "${mongoose.connection.name}")`);
  } catch (err) {
    console.error('Connexion MongoDB impossible :', err.message);
    console.error('Verifiez MONGO_URI dans .env et Network Access dans Atlas.');
    process.exit(1);
  }
}

app.listen(PORT, () =>
  console.log(`Serveur Express actif sur le port ${PORT} (stockage : ${useDb ? 'MongoDB' : 'memoire'})`)
);
