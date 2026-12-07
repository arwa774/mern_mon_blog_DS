import mongoose from 'mongoose';

// Meme structure que userModel.js de la Seance 4 (mot de passe stocke hache par bcrypt)
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Le nom est obligatoire'], trim: true },
    email: {
      type: String,
      required: [true, 'L email est obligatoire'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Format d email invalide']
    },
    password: { type: String, required: true }, // hash bcrypt ($2a$10$...), jamais le mot de passe en clair
    role: { type: String, default: 'author' }
  },
  { timestamps: true }
);

export default mongoose.model('User', userSchema);
