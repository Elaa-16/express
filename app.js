/*const express = require('express');
const app = express();

// Définir EJS comme moteur de rendu
app.set('view engine', 'ejs');

// Servir les fichiers statiques
app.use(express.static('public'));

// Définir une route pour la page de profil
app.get('/profile', (req, res) => {
    const user = {
        name: 'John Doe',
        age: 28,
        occupation: 'Software Engineer',
        hobbies: ['Coding', 'Gaming', 'Hiking']
    };

    res.render('profile', { user });
});

// Démarrer le serveur
const PORT = 3000;
app.listen(PORT, () =>
    console.log(`Serveur en cours d'exécution sur http://localhost:${PORT}`)
);*/

const express = require("express");
const app = express();

// Middleware
app.set("view engine", "ejs");
app.use(express.static("public"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Base de données temporaire
let tasks = [];

// Home
app.get("/", (req, res) => {
    res.render("index", { user: "Elaa" });
});

// About
app.get("/about", (req, res) => {
    res.render("about", {
        name: "Elaa",
        description: "Étudiante en Génie Logiciel — Atelier Express + EJS"
    });
});

// Contact
app.get("/contact", (req, res) => {
    res.render("contact", { email: "elaa@example.com" });
});

// Liste des tâches
app.get("/tasks", (req, res) => {
    res.render("tasks", { tasks, total: tasks.length });
});

// Ajouter une tâche (API)
app.post("/tasks", (req, res) => {
    const title = req.body.title;

    if (!title || title.trim() === "") {
        return res.status(400).json({ error: "Le titre est obligatoire !" });
    }

    tasks.push({ id: tasks.length + 1, title });
    res.json({ message: "Tâche ajoutée", tasks });
});

// Lancer le serveur
app.listen(3000, () =>
    console.log("Serveur démarré : http://localhost:3000")
);
