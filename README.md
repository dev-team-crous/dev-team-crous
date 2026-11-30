# dev-team-crous

Projet d'équipe du CROUS, développé à 7 en workflow GitHub Flow.

Toute contribution passe par une Pull Request : les règles de branches, de
commits et de relecture sont décrites dans **[CONTRIBUTING.md](CONTRIBUTING.md)**.

## Stack technique

| Brique | Version | Rôle |
|---|---|---|
| [Vite](https://vite.dev/) | 8 | Serveur de dev (HMR) et build de production |
| [React](https://react.dev/) | 19 | Bibliothèque d'interface, en JSX |
| [Vitest](https://vitest.dev/) + Testing Library | 5 | Tests unitaires et de composants, en environnement `jsdom` |
| [oxlint](https://oxc.rs/docs/guide/usage/linter) | 1 | Linter (fourni par le template Vite, configuré dans `.oxlintrc.json`) |

## Démarrage

Les commandes et le détail de l'installation sont dans
[CONTRIBUTING.md §1](CONTRIBUTING.md#1-démarrage). En résumé :

```bash
npm install
cp .env.example .env     # puis remplir les valeurs
npm run dev              # http://localhost:5173
```

## Structure

```
src/
  components/    composants réutilisables
  pages/         pages de l'application
  hooks/         hooks personnalisés (préfixés par `use`)
  services/      appels API
  utils/         fonctions utilitaires
  assets/        images, polices
```

Les variables d'environnement destinées au navigateur doivent être préfixées
par `VITE_` pour être exposées par Vite (voir `.env.example`). `.env` n'est
jamais committé.

## Qualité

`npm run lint`, `npm test` et `npm run build` sont rejoués par la CI
([`.github/workflows/ci.yml`](.github/workflows/ci.yml)) sur chaque Pull
Request. Une PR ne peut être fusionnée que si cette CI est verte et qu'elle a
reçu au moins une approbation.
