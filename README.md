# ProConnect BONJOUR

## 1. Lancer ce site localement

Vous devez avoir Node.js v26.15.1 (ou une version 26.x plus récente) installé sur votre machine, comme l'exige le champ `engines` du `package.json`.

### 1.1. Télécharger le repo

```sh
git clone https://github.com/betagouv/proconnect-landing-page
cd proconnect-landing-page
```

### 1.2. Créer un `.env`

Il faut un fichier `.env` (gitignoré) pour rendre le répo fonctionnel :

```sh
cp .env.example .env
```

### 1.3. Faire les NPM installations

```sh
npm install
```

### 1.4. Lancer le serveur

```sh
npm run dev
```

Welcome on localhost :
http://localhost:3001

## 2. Architecture

Les pages sont écrites en TSX et rendues directement par le serveur Express avec [`@kitajs/html`](https://html.kitajs.org/) : aucun bundle JavaScript applicatif n'est envoyé au navigateur.

- `src/views/` : layout, composants et pages TSX ;
- `src/app/pagesRouter.tsx` : routes des pages ;
- `public/` : images et feuilles de style ;
- le [DSFR](https://www.systeme-de-design.gouv.fr/) (CSS et JS) est servi sous `/dsfr` depuis `node_modules/@gouvfr/dsfr`.

`@kitajs/html` n'échappe pas le contenu par défaut. Tout contenu dynamique non fiable doit être échappé avec l'attribut `safe` ; le contenu considéré comme fiable (constantes écrites par l'équipe, données de session renvoyées par ProConnect) est porté par des variables préfixées par `safe`. Le plugin `@kitajs/ts-html-plugin` signale les oublis dans l'éditeur et via `npm run xss-scan` (lancé en CI).

## 3. Package Scripts

| Command            | Description                           |
| :----------------- | :------------------------------------ |
| `npm run dev`      | Starts local dev server (with reload) |
| `npm run build`    | Compiles the server                   |
| `npm run start`    | Starts the compiled server            |
| `npm run xss-scan` | Checks the TSX views for XSS leaks    |
| `npm run format`   | Run prettier on all the code          |
