const express = require('express');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.set('view engine', 'ejs');
app.use(express.static('public'));

// Tâches (la "base de données" temporaire)
let tasks = [
  { id: 1, title: 'Apprendre Express', done: false },
  { id: 2, title: 'Créer une application de démonstration', done: false },
];

// Page d'accueil
app.get('/', (req, res) => {
  res.render('index', { user: 'Student' });
});

// Page des tâches
app.get('/tasks', (req, res) => {
  res.render('tasks', { tasks });
});

// API : Obtenir toutes les tâches
app.get('/api/tasks', (req, res) => {
  res.json(tasks);
});

// API : Ajouter une tâche
app.post('/api/tasks', (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    done: false
  };
  tasks.push(newTask);
  res.status(201).json(newTask);
});

// Lancer le serveur
app.listen(PORT, () => console.log(`Serveur en cours d'exécution sur http://localhost:${PORT}`));

app.use(express.static('public'));
