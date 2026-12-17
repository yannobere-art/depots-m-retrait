# Héberger l’app sur GitHub + un hébergeur gratuit

GitHub ne fait pas tourner ton application : il sert seulement à **stocker le code**. Ensuite, un hébergeur (gratuit) lit le code depuis GitHub et te donne un **lien permanent** du type `https://ton-projet.enzonic.dev` ou `https://ton-projet.onrender.com`.

Voici les étapes, simplement.

## 1. Créer un compte GitHub

1. Va sur https://github.com/signup
2. Crée ton compte (email + mot de passe).
3. Vérifie ton email.

## 2. Créer un dépôt (repository)

1. Une fois connecté, clique sur le **+** en haut à droite → **New repository**.
2. **Repository name** : `depot-retrait-platform`
3. Laisse **Public** (ou Mettre en privé, mais l’hébergeur gratuit doit pouvoir y accéder).
4. **Ne coche PAS** “Add a README file” pour l’instant (le dossier contient déjà ses fichiers).
5. Clique sur **Create repository**.

GitHub t’affiche une page avec des commandes. On va passer par l’application GitHub Desktop pour éviter les commandes compliquées.

## 3. Installer GitHub Desktop (facile, sans commandes)

1. Télécharge https://desktop.github.com
2. Installe, puis connecte ton compte GitHub.

## 4. Mettre ton projet dans le dépôt

1. Dans GitHub Desktop : **File → Add Local Repository**
2. Choisis le dossier :
   `C:\Users\EMANN\Documents\Projet par défaut\depot-retrait-platform`
3. Si GitHub Desktop dit “This directory is not a Git repository”, clique sur **Create a repository** et lie-le au dépôt créé à l’étape 2.
4. Dans le champ **Summary (required)**, écris par exemple : `Première version`
5. Clique sur **Commit to main** (en bas à gauche).
6. Clique sur **Publish repository** (en haut) et choisis le dépôt `depot-retrait-platform` créé sur GitHub.
7. Vérifie sur github.com : les fichiers `server.js`, `index.html`, `package.json`, `data.json`, `README.md` doivent apparaître.

À partir de maintenant, ton code est sur GitHub. À chaque modification, tu fais un **Commit** puis **Push origin** dans GitHub Desktop.

## 5. Déployer sur un hébergeur gratuit

### Option A — Enzonic (recommandé : garde ton `data.json`)

1. Va sur https://panel.enzonic.com et crée un compte.
2. Crée un serveur : **Node.js**, plan **Free**.
3. Deux façons de mettre le code :
   - soit connecte ton dépôt GitHub (Git Sync),
   - soit uploade les fichiers via le gestionnaire de fichiers / SFTP.
4. Commande de démarrage : `npm start`
5. Port : ton serveur écoute déjà sur `process.env.PORT || 3000`, donc ça marchera.
6. Récupère le sous-domaine donné (ex. `https://depot-retrait.enzonic.dev`) : **c’est ton lien permanent**.

### Option B — Render (simple, mais données non persistantes en gratuit)

1. Va sur https://render.com → **New +** → **Web Service**.
2. Connecte ton compte GitHub et choisis le dépôt `depot-retrait-platform`.
3. Runtime : **Node**
4. Build Command : `npm install` (ou vide)
5. Start Command : `npm start`
6. Plan : **Free**
7. Déploie. Tu obtiens `https://depot-retrait-platform.onrender.com`.

⚠️ Sur Render gratuit, le fichier `data.json` est **réinitialisé** quand le service redémarre. Pour garder les données, il faut utiliser une base de données ou un plan payant avec disque.

## 6. Partager le lien

Une fois l’hébergeur configuré, donne **un seul lien** (ex. `https://depot-retrait.enzonic.dev`) à toutes les personnes :
- même Wi-Fi ou pas,
- téléphone ou ordinateur,
- tout le monde voit les mêmes dépôts/retraits, le même solde et le même historique de changements.

## Résumé

- **GitHub** = où vit ton code.
- **Hébergeur** = qui fait tourner l’app et donne le lien permanent.
- **Lien unique** = l’URL de l’hébergeur, à partager à tout le monde.
