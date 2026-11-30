# Guide de contribution

Bienvenue dans l'équipe ! Ce document décrit comment travailler ensemble sur ce dépôt.

## 1. Démarrage

```bash
git clone <url-du-repo>
cd <nom-du-repo>
npm install
cp .env.example .env     # puis remplir les valeurs (ne jamais committer .env)
npm run dev
```

Commandes utiles :

| Commande | Rôle |
|---|---|
| `npm run dev` | Lancer le projet en local |
| `npm run lint` | Vérifier le style du code |
| `npm test` | Lancer les tests |
| `npm run build` | Construire la version de production |

## 2. Workflow Git (GitHub Flow)

1. Se mettre à jour : `git checkout main && git pull`
2. Créer une branche : `git checkout -b feature/nom-court`
3. Coder, puis committer régulièrement.
4. Pousser : `git push -u origin feature/nom-court`
5. Ouvrir une **Pull Request** vers `main`.
6. Attendre la relecture et la CI verte.
7. Merge en **Squash and merge**, puis supprimer la branche.

**Interdit : pousser directement sur `main`.**

### Nommage des branches
- `feature/xxx` : nouvelle fonctionnalité
- `fix/xxx` : correction de bug
- `hotfix/xxx` : correction urgente en production
- `docs/xxx` : documentation

## 3. Messages de commit (Conventional Commits)

Format : `type: description courte`

- `feat: ajout du formulaire de recherche`
- `fix: correction du bug de connexion`
- `docs: mise à jour du README`
- `style: formatage du code`
- `refactor: simplification du composant Header`
- `test: ajout des tests du panier`
- `chore: mise à jour des dépendances`

## 4. Pull Requests

- Une PR = un sujet. Idéalement moins de 300 lignes modifiées.
- Remplir le template de PR (description, captures d'écran si changement visuel).
- Lier l'issue : `Closes #12`.
- **Minimum 1 approbation** (2 pour authentification, base de données, paiement).
- On ne valide jamais sa propre PR.
- **Délai de relecture : 24 h maximum.** Si ça bloque, prévenir l'équipe.
- Répondre à tous les commentaires avant de merger.

## 5. Conventions de code React

- Composants en **PascalCase** (`UserCard.jsx`), fichiers utilitaires en camelCase.
- **Un composant par fichier.**
- Composants fonctionnels et hooks uniquement (pas de classes).
- Hooks personnalisés préfixés par `use` (`useAuth`).
- Pas de `console.log` ni de code commenté dans les PR.
- Pas de valeurs en dur (URLs, clés) : utiliser les variables d'environnement.
- Le code doit passer `npm run lint` sans erreur.

### Structure conseillée
```
src/
  components/    composants réutilisables
  pages/         pages de l'application
  hooks/         hooks personnalisés
  services/      appels API
  utils/         fonctions utilitaires
  assets/        images, polices
```

## 6. Issues et suivi

- Une issue par tâche, **assignée à une seule personne**.
- Labels : `bug`, `feature`, `urgent`, `docs`, `bonne première tâche`.
- Le tableau GitHub Projects suit : *À faire → En cours → En revue → Terminé*.
- Mettre à jour le statut de ses tâches quotidiennement.

## 7. Sécurité

- **Jamais de secret dans le code** (clés API, mots de passe, tokens).
- `.env` est dans `.gitignore` ; seul `.env.example` (sans valeurs réelles) est versionné.
- Si un secret est committé par erreur : prévenir immédiatement un admin et **changer le secret**.

## 8. Communication

- Canal principal : à définir (WhatsApp / Discord / Slack).
- Point d'équipe : 15 min, 2 à 3 fois par semaine.
- Les décisions techniques importantes sont notées dans une issue ou dans `docs/`.

## 9. Nouveau membre : checklist

- [ ] Activer la 2FA sur GitHub
- [ ] Accepter l'invitation à l'Organization
- [ ] Cloner le projet et le lancer en local
- [ ] Lire ce document
- [ ] Prendre une issue étiquetée `bonne première tâche`
