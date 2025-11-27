const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // Importer cors
const Task = require('./models/Task'); // Assure-toi d'avoir créé le modèle Task

const app = express();

// Middleware
app.use(express.json()); // pour analyser le JSON
app.use(cors()); // activer CORS pour autoriser le frontend

// Connexion à MongoDB
mongoose.connect('mongodb://localhost:27017/todoApp') // plus besoin des options
  .then(() => console.log('Connecté à la base de données MongoDB'))
  .catch(err => console.log('Erreur de connexion à MongoDB:', err));

// Routes

// Récupérer toutes les tâches
app.get('/tasks', async (req, res) => {
  try {
    const tasks = await Task.find();
    res.json(tasks);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Ajouter une tâche
app.post('/tasks', async (req, res) => {
  const { title } = req.body;
  try {
    const newTask = new Task({ title });
    await newTask.save();
    res.json(newTask);
  } catch (err) {
    res.status(500).send(err);
  }
});

// Supprimer une tâche
app.delete('/tasks/:id', async (req, res) => {
  try {
    await Task.findByIdAndDelete(req.params.id);
    res.json({ message: 'Tâche supprimée' });
  } catch (err) {
    res.status(500).send(err);
  }
});

// Lancer le serveur
app.listen(5000, () => {
  console.log('Serveur backend en cours d\'exécution sur le port 5000');
});
