# Plateforme Dépôts & Retraits (interconnectée)

Application web partagée : toute personne qui ouvre le même lien/serveur voit les mêmes **dépôts**, **retraits**, le **solde** et les **changements** (historique). Les données sont stockées sur le serveur dans `data.json`.

## Lancer

```bash
cd depot-retrait-platform
npm start
```

Puis ouvrir : http://localhost:3000

## Fonctionnalités

- Ajouter des dépôts/retraits (partagés pour tous)
- Supprimer une opération
- **Réinitialiser toutes les données** : bouton protégé par mot de passe (**Ziper123@**)
- **Paramètres (nom + logo)** : protégés par mot de passe (**Ziper123@**), appliqués pour tout le monde (stockés sur le serveur)
- Historique des changements affiché à droite

## Note

Pour un accès depuis d’autres appareils sur le même réseau, utilisez l’adresse IP de votre machine (ex. `http://192.168.x.x:3000`). Pour un accès public sur Internet, il faut déployer ce serveur (hébergement Node) derrière une URL publique.