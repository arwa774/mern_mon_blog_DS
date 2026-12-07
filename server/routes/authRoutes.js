import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../middleware/authMiddleware.js';
import User from '../models/User.js';

const router = express.Router();

// MongoDB Atlas si MONGO_URI est renseigne, sinon comptes en memoire
const useDb = Boolean(process.env.MONGO_URI);

// Compte de test pre-configure (mot de passe hache par bcrypt) pour le mode memoire
const users = [
  {
    id: 'u1',
    name: 'Etudiant Polytech',
    email: 'etudiant@polytecsousse.tn',
    passwordHash: bcrypt.hashSync('mern2026', 10),
    role: 'author'
  }
];

// POST /api/auth/register
router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (!name || !email || !password) {
    return res.status(400).json({ message: 'Tous les champs sont obligatoires.' });
  }
  try {
    const exists = useDb ? await User.findOne({ email: email.toLowerCase() }) : users.find((u) => u.email === email);
    if (exists) {
      return res.status(400).json({ message: 'Cet email est deja utilise.' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    if (useDb) {
      await User.create({ name, email, password: passwordHash, role: 'author' });
    } else {
      users.push({ id: 'u' + Date.now(), name, email, passwordHash, role: 'author' });
    }
    res.status(201).json({ message: 'Compte cree avec succes.' });
  } catch (err) {
    // ex. format d email refuse par le schema Mongoose
    res.status(400).json({ message: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  try {
    const user = useDb ? await User.findOne({ email: String(email).toLowerCase() }) : users.find((u) => u.email === email);
    const hash = useDb ? user?.password : user?.passwordHash;
    if (!user || !(await bcrypt.compare(password, hash))) {
      return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
    }
    const userPublic = { id: String(user._id ?? user.id), name: user.name, email: user.email, role: user.role };
    const token = jwt.sign(userPublic, JWT_SECRET, { expiresIn: '2h' });
    res.status(200).json({ token, user: userPublic });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
