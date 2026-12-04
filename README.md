# ProConnect BONJOUR

## 1. Lancer ce site localement

Vous devez avoir node v24.11 installé sur votre machine.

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

Welcome on localhost : http://localhost:3001

## 2. Organisation du code

Le site est rendu côté serveur par Express, avec des templates [EJS](https://ejs.co/) et le [DSFR](https://www.systeme-de-design.gouv.fr/) (`@gouvfr/dsfr`).

| Dossier         | Contenu                                                                    |
| :-------------- | :------------------------------------------------------------------------- |
| `src/app`       | Application Express : routes, authentification OpenID Connect              |
| `src/data`      | Données affichées par les pages : services, glossaire, documentation, etc. |
| `src/views`     | Templates EJS : `layout.ejs`, `partials/` et `pages/`                      |
| `src/public`    | Fichiers statiques : images, CSS et scripts côté navigateur                |
| `/dsfr` (servi) | Fichiers de `node_modules/@gouvfr/dsfr/dist`                               |

## 3. Package Scripts

| Command          | Description                                        |
| :--------------- | :------------------------------------------------- |
| `npm run dev`    | Starts local dev server (reloads on `.ts`, `.ejs`) |
| `npm run build`  | Compiles the server                                |
| `npm run start`  | Starts the compiled server                         |
| `npm run format` | Run prettier on all the code                       |
