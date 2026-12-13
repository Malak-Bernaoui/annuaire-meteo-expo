# AnnuaireMeteo

Application mobile **React Native / Expo** qui regroupe trois écrans accessibles par onglets :

| Onglet | Description | API utilisée |
|---|---|---|
| **Annuaire** | Liste d'utilisateurs avec ajout, modification et suppression (CRUD) | [JSONPlaceholder](https://jsonplaceholder.typicode.com/users) via `axios` |
| **Météo** | Météo actuelle de Casablanca, Rabat ou Marrakech (température, vent, description) | [Open-Meteo](https://open-meteo.com/) via `fetch` |
| **Tâches** | Liste de 15 tâches avec ajout, changement d'état (terminée / à faire) et suppression | [JSONPlaceholder](https://jsonplaceholder.typicode.com/todos) via `axios` |

L'application fonctionne sur Android, iOS et le web.

## Fonctionnalités

- **Requêtes HTTP** : `GET`, `POST`, `PUT` et `DELETE` vers une API REST.
- **États de chargement et d'erreur** : indicateur de chargement (`ActivityIndicator`), message d'erreur et bouton « Réessayer ».
- **Messages de retour** après chaque action (« Utilisateur ajouté », « Tâche supprimée », etc.).
- **Météo** : traduction du code météo (`weather_code`) en texte (ciel dégagé, nuageux, pluie, neige, orage…) et rechargement automatique quand on change de ville.

> ℹ️ JSONPlaceholder est une fausse API : elle répond aux requêtes `POST`, `PUT` et `DELETE` mais n'enregistre rien. Les changements sont donc visibles dans l'application jusqu'au prochain rechargement seulement. Comme le serveur renvoie toujours le même `id` pour un nouvel élément, l'application génère un identifiant unique avec `Date.now()`.

## Technologies

- [Expo](https://expo.dev/) SDK 58
- React Native 0.88 / React 19
- [axios](https://axios-http.com/) pour les appels HTTP
- `react-native-web` pour la version web

## Structure du projet

```
AnnuaireMeteo/
├── App.js                  # Barre d'onglets et affichage de l'écran actif
├── index.js                # Point d'entrée Expo
├── app.json                # Configuration Expo (nom, icônes…)
├── assets/                 # Icônes et images
└── components/
    ├── UsersScreen.js      # Annuaire (CRUD utilisateurs)
    ├── MeteoScreen.js      # Météo par ville
    └── TachesScreen.js     # Liste de tâches (CRUD)
```

## Installation et lancement

Prérequis : [Node.js](https://nodejs.org/) (version LTS) et l'application **Expo Go** sur votre téléphone (ou un émulateur Android / simulateur iOS).

```bash
# 1. Installer les dépendances
npm install

# 2. Lancer le serveur de développement
npm start
```

Ensuite :

- scannez le QR code avec **Expo Go** (Android) ou l'appareil photo (iOS),
- ou appuyez sur `a` (Android), `i` (iOS) ou `w` (web) dans le terminal.

Raccourcis disponibles :

```bash
npm run android   # ouvrir sur Android
npm run ios       # ouvrir sur iOS
npm run web       # ouvrir dans le navigateur
```

Une connexion Internet est nécessaire, car toutes les données viennent d'API en ligne.
