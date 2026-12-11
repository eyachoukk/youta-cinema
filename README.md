# YOUTA-CINEMA

> Application web de gestion des films — projet individuel
> Module : Framework Web côté client – React.js · Classe : GLSI 2 · Année universitaire 2026–2027

## 1. Description du projet

**YOUTA-CINEMA** est un catalogue de films conçu comme une revue de cinéma éditoriale.
L'application permet de :

- découvrir les films (page d'accueil avec film à la une, sélection des mieux notés, index par genre) ;
- parcourir le catalogue complet ;
- rechercher un film par titre et filtrer par genre (les deux filtres se combinent) ;
- consulter la fiche détaillée d'un film ;
- **ajouter**, **modifier** et **supprimer** un film (toutes ces opérations passent par l'API REST) ;
- gérer ses **films favoris** (bonus), mémorisés dans le navigateur.

### Identité visuelle

- Palette : ivoire chaud, bordeaux profond, lie-de-vin, orange brûlé atténué, beige, anthracite
  (variables CSS dans `src/styles/variables.css`).
- Typographies : **Fraunces** (serif expressive pour les titres) et **Manrope** (sans-serif pour l'interface), via Google Fonts.
- Logo original : un cercle (l'objectif) traversé par un « Y » dont les branches s'ouvrent comme le faisceau d'un projecteur (`src/components/Logo.jsx`, `public/favicon.svg`).
- Mise en page éditoriale : compositions asymétriques, numérotation façon sommaire, filets, tampons de note, affiches superposées.

## 2. Technologies utilisées

| Technologie | Rôle |
|---|---|
| React 19 (composants fonctionnels + hooks) | Interface |
| Vite | Outil de développement et de build |
| JavaScript (sans TypeScript) | Langage |
| React Router DOM | Navigation entre les pages |
| Context API | État global (films, favoris) |
| Fetch API | Appels à l'API REST |
| HTML5 / CSS3 standard | Structure et styles (aucun framework CSS) |
| Lucide React | Icônes |
| Git / GitHub | Gestion de versions |

## 3. Structure du projet

```
youta-cinema/
├── public/
│   └── favicon.svg              # monogramme du logo
├── src/
│   ├── components/              # composants réutilisables
│   │   ├── Navbar.jsx  Footer.jsx  Logo.jsx
│   │   ├── MovieCard.jsx  MovieGrid.jsx  MovieForm.jsx
│   │   ├── SearchBar.jsx  GenreFilter.jsx  FavoriteButton.jsx
│   │   ├── PosterImage.jsx       # affiche + image de secours si l'URL est cassée
│   │   ├── Loading.jsx  ErrorMessage.jsx  EmptyState.jsx
│   │   ├── ConfirmDialog.jsx  FlashMessage.jsx  ScrollToTop.jsx
│   ├── context/
│   │   ├── MovieContext.jsx      # films, chargement, erreur, CRUD via l'API
│   │   └── FavoritesContext.jsx  # ID favoris + localStorage
│   ├── hooks/
│   │   └── useMovies.js          # useMovies, useFavorites, useMovie(id)
│   ├── pages/
│   │   ├── Home.jsx  Movies.jsx  MovieDetails.jsx
│   │   ├── AddMovie.jsx  EditMovie.jsx  Favorites.jsx  NotFound.jsx
│   ├── services/
│   │   └── movieService.js       # toutes les requêtes Fetch
│   ├── utils/
│   │   ├── validation.js         # règles de validation (messages en français)
│   │   └── format.js             # durée, note, genres, recherche sans accents
│   ├── styles/                   # variables, global, navbar, home, movies,
│   │                             # movie-card, movie-details, forms, responsive
│   ├── App.jsx                   # routes
│   └── main.jsx                  # point d'entrée + providers
├── .env.example
├── index.html
├── package.json
└── vite.config.js
```

## 4. Installation

Prérequis : **Node.js 18 ou plus** et **npm**.

Le projet utilise deux dossiers côte à côte :

```
Eya/
├── api-films/       # API fournie par l'enseignante (backend)
└── youta-cinema/    # cette application (frontend)
```

## 5. Backend : installation et lancement de l'API

```bash
git clone https://github.com/sirineelayeb/api-films.git
cd api-films
npm install
npm start
```

L'API (json-server) démarre sur **http://localhost:3000/movies**.
Gardez ce terminal ouvert.

> Attention : la ressource s'appelle **`/movies`** (et non `/films`).
> Pour remettre les données d'origine : `npm run reset`.

Structure d'un film renvoyé par l'API :

```json
{
  "id": 1,
  "titre": "Inception",
  "realisateur": "Christopher Nolan",
  "genre": "Science-fiction",
  "annee": 2010,
  "duree": 148,
  "note": 8.8,
  "affiche": "https://image.tmdb.org/t/p/w500/....jpg"
}
```

## 6. Frontend : installation et lancement

Dans un **deuxième terminal** :

```bash
cd youta-cinema
npm install
cp .env.example .env      # sous Windows PowerShell : Copy-Item .env.example .env
npm run dev
```

Ouvrez **http://localhost:5173**.

Build de production :

```bash
npm run build
npm run preview
```

## 7. Configuration de l'API

L'adresse de l'API est lue dans la variable d'environnement `VITE_API_URL` :

```
VITE_API_URL=http://localhost:3000/movies
```

Si la variable est absente, l'application utilise cette même adresse par défaut.
Après une modification du fichier `.env`, relancez `npm run dev`.

Opérations utilisées (`src/services/movieService.js`) :

| Opération | Méthode | URL |
|---|---|---|
| Liste des films | GET | `/movies` |
| Détail d'un film | GET | `/movies/:id` |
| Ajout | POST | `/movies` |
| Modification | PUT | `/movies/:id` |
| Suppression | DELETE | `/movies/:id` |

Les erreurs sont gérées : API injoignable, erreur HTTP, film introuvable (404), données refusées (400, avec le détail renvoyé par l'API), réponse JSON invalide.

## 8. Routes de l'application

| Route | Page |
|---|---|
| `/` | Accueil |
| `/films` | Catalogue (accepte `?q=titre&genre=Genre`) |
| `/films/:id` | Fiche détaillée d'un film |
| `/films/ajouter` | Ajout d'un film |
| `/films/modifier/:id` | Modification d'un film |
| `/favoris` | Films favoris |
| `*` | Page 404 « Page introuvable » |

## 9. Fonctionnalités principales

- **Catalogue** : cartes avec affiche, titre, genre, année, note sur 10, bouton « Lire la fiche » et cœur favori ; recherche par titre (insensible aux accents et à la casse), filtre par genre, filtres combinés, bouton « Effacer les filtres », états de chargement (squelettes), d'erreur et de résultat vide.
- **Fiche film** : titre, affiche, réalisateur, genre, année, durée, note ; boutons retour, modifier, supprimer (avec confirmation) et favori ; message « Film introuvable » si l'ID n'existe pas ; redirection vers `/films` après suppression.
- **Formulaire** (même composant `MovieForm` pour l'ajout et la modification) : validation de chaque champ avec messages en français, aperçu de l'affiche en direct, état d'enregistrement, affichage des erreurs de l'API, redirection après succès.
- **Favoris** (bonus) : Context API + `localStorage` (seuls les ID sont stockés), compteur dans la barre de navigation, conservation après rafraîchissement ; un film supprimé est retiré des favoris.
- **Responsive** : bureau, portable, tablette et mobile (menu plein écran, grille adaptée, formulaire réorganisé).
- **Accessibilité** : HTML sémantique, labels, textes alternatifs, focus visible, `aria-*` sur les boutons icônes, respect de `prefers-reduced-motion`.

### Règles de validation

| Champ | Règle |
|---|---|
| Titre, Réalisateur, Genre | Obligatoires |
| Année | Nombre entier entre 1888 et l'année en cours |
| Durée | Nombre strictement positif |
| Note | Nombre entre 0 et 10 |
| Affiche | URL valide en `http://` ou `https://` |

## 10. Suggestions de commits Git

```
chore: initialiser le projet React avec Vite
feat(design): ajouter le design system (variables CSS, typographies, logo)
feat(api): créer le service movieService avec Fetch
feat(context): ajouter MovieContext et FavoritesContext
feat(ui): créer la barre de navigation, le pied de page et les cartes de films
feat(home): composer la page d'accueil éditoriale
feat(catalogue): afficher les films avec recherche et filtre par genre
feat(details): ajouter la fiche film et la suppression avec confirmation
feat(form): ajouter le formulaire d'ajout et de modification avec validation
feat(favoris): gérer les favoris avec localStorage
feat(404): ajouter la page introuvable
style: affiner le responsive et les micro-interactions
docs: rédiger le README
```
