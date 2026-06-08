# Firefox Gravity

Petit délire en React + TypeScript avec Vite : j'ai refait une page d'accueil style Firefox.

L'idée vient du projet culte Google Gravity de Mr.doob :
https://mrdoob.com/projects/chromeexperiments/google-gravity/

merci Théo :)


## Comment ça marche

La page est construite en React avec des blocs classiques : logo, barre de recherche, raccourcis et cartes d'articles. Au départ, tout reste fixe comme une vraie page d'accueil.

Quand on valide la première recherche, le code récupère la position de chaque bloc avec `getBoundingClientRect()`, puis Matter.js transforme ces éléments en corps physiques. Ensuite, les positions calculées par le moteur physique sont appliquées aux vrais éléments HTML avec des `transform`.

J'ai aussi ajouté quelques détails pour que ça soit plus agréable :

- les blocs ne tombent qu'après la première recherche ;
- les articles commencent avec un léger angle pour éviter une chute trop droite ;


## Lien

https://mickaelsuard.github.io/firefox-gravity/

## Lancer le projet

```bash
npm install
npm run dev
```

Puis ouvrir l'adresse affichée par Vite, généralement :

```bash
http://localhost:5173
```

Pour compiler :

```bash
npm run build
```
