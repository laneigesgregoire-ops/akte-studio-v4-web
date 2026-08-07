# AKTE Studio V4 — Fichiers de déploiement web

Dossier statique complet, prêt à héberger tel quel sur n'importe quel hébergeur web
(Netlify, Vercel, GitHub Pages, OVH, Nginx/Apache, Cloudflare Pages, etc.).

## Contenu

```
akte-studio-v4-web/
├── index.html          # page d'entrée
├── css/
│   └── styles.css      # tous les styles (identité visuelle AKTE)
├── js/
│   └── app.js           # toute la logique de l'application (React)
└── images/
    └── logo-akte.png    # logo AKTE (favicon + sidebar)
```

## Déploiement

Ce dossier n'a besoin d'aucune étape de build : uploadez-le tel quel à la racine
de votre hébergement (ou dans un sous-dossier) et `index.html` fonctionnera
directement.

- **Netlify / Vercel** : glisser-déposer ce dossier dans l'interface de déploiement.
- **Hébergement mutualisé (OVH, o2switch...)** : envoyer le contenu par FTP dans
  `www/` ou `public_html/`.
- **Nginx / Apache** : copier le dossier dans la racine servie (`/var/www/html`),
  aucune configuration serveur particulière requise (site 100% statique).
- **GitHub Pages** : pousser ce dossier dans un dépôt et activer Pages sur la
  branche concernée.

## Ce qu'il faut savoir avant d'aller plus loin

- **Pas de backend.** Toutes les données (mercuriale, recettes, planning,
  utilisateurs) vivent en mémoire dans le navigateur de chaque visiteur et sont
  perdues à la fermeture de l'onglet. C'est un prototype front-end, pas encore
  un SaaS multi-utilisateurs persistant.
- **Transpilation JSX en direct.** `app.js` est écrit en JSX et transpilé dans le
  navigateur via Babel standalone (chargé par CDN dans `index.html`). Cela
  fonctionne bien pour ce projet, mais alourdit le chargement initial par
  rapport à un vrai build (Vite/webpack). Pour un site à fort trafic, prévoir
  une étape de build qui pré-compile `app.js` en JavaScript natif minifié.
- **Dépendances via CDN.** React, ReactDOM, Babel standalone et SheetJS (export
  Excel) sont chargés depuis `unpkg.com` dans `index.html`. Cela nécessite que
  les visiteurs aient accès à ce CDN ; pour un environnement fermé/intranet, il
  faudra héberger ces librairies localement.
- **Espace API & Intégrations** (onglet Paramètres) est une maquette d'interface :
  aucune clé API n'est transmise ou stockée de façon sécurisée depuis ce
  dossier statique. Le vrai backend à connecter (`akte-erp-api`) a été fourni
  séparément dans une conversation précédente.
