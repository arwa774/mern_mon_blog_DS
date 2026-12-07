import mongoose from 'mongoose';

// Article avec les memes champs que le TP S9 (titre, categorie, contenu, auteur)
const articleSchema = new mongoose.Schema(
  {
    titre: { type: String, required: [true, 'Le titre est obligatoire'], trim: true },
    categorie: { type: String, default: 'MERN', trim: true },
    contenu: { type: String, required: [true, 'Le contenu est obligatoire'] },
    auteur: { type: String, required: true }
  },
  {
    timestamps: true,
    // "id" (texte) est ajoute au JSON : le front React utilise article.id
    toJSON: { virtuals: true, versionKey: false }
  }
);

export default mongoose.model('Article', articleSchema);
