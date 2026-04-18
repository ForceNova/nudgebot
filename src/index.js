// NudgeBot - Assistant IA personnel
// Point d'entrée principal

const express = require('express');
const dotenv = require('dotenv');

// Chargement des variables d'environnement
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Routes de base
app.get('/', (req, res) => {
  res.json({
    name: 'NudgeBot',
    version: '1.0.0',
    description: 'Assistant IA personnel polyvalent et compétent',
    endpoints: {
      '/api/chat': 'Endpoint de chat principal',
      '/api/tools': 'Liste des outils disponibles',
      '/api/health': 'Vérification de santé'
    }
  });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`🚀 NudgeBot démarré sur le port ${PORT}`);
  console.log(`📡 Accès: http://localhost:${PORT}`);
});

module.exports = app;