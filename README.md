# MERN To-Do App - TP4

Application de gestion de tâches réalisée avec le stack MERN.

## Technologies utilisées

- MongoDB
- Express.js
- React.js
- Node.js
- JWT
- bcryptjs
- Axios

## Fonctionnalités demandées

- Inscription utilisateur
- Connexion utilisateur
- Authentification avec JWT
- Hashage du mot de passe avec bcryptjs
- Ajout de tâches
- Affichage des tâches de l'utilisateur connecté
- Suppression de tâches
- Déconnexion

## Fonctionnalités ajoutées

- Marquer une tâche comme terminée / non terminée
- Filtrer les tâches : toutes, à faire, terminées
- Ajouter une priorité : faible, moyenne, haute
- Compteur dynamique : total, terminées, à faire

## Lancement du backend
cd backend
npm install
npm run dev
Lancement du frontend
cd frontend
npm install
npm start
Variables d'environnement
Créer un fichier .env dans le dossier backend avec :
MONGO_URI=your_mongodb_connection_string
PORT=3001
JWT_SECRET=your_jwt_secret
