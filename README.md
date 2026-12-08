# Recettes enrichies par IA – TP 3

Starter du **TP 3 – Enrichissement** du cours DEVAPI.

Au fil des TP, vous construisez une plateforme de recettes en microservices : une gateway REST, des services en gRPC, puis un enrichissement des recettes par un LLM en arrière-plan. Ce starter contient la correction du TP 2 (les recettes) ; ce TP ajoute l'enrichissement, par événements et par jobs.

```sh
pnpm install
pnpm secret   # secret de signature des JWT, écrit dans .env (inutile si .env existe déjà)
pnpm infra    # les bases, Redis et NATS, dans Docker
pnpm dev      # les apps en mode watch, le front sur http://localhost:5173
```

## Ce qui est fourni

| Où                                     | Quoi                                                                                                                         |
| -------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `apps/front`                           | le front React, complet : il ne parle qu'à la gateway                                                                        |
| `apps/gateway`                         | la gateway des TP 1 et 2 : authentification, ressource `/recipes`                                                            |
| `apps/user`                            | le user service du TP 1, en gRPC                                                                                             |
| `apps/recipe`                          | le recipe service du TP 2, en gRPC, avec l'adresse de NATS dans sa config                                                    |
| `apps/enricher`                        | une app Nest connectée à NATS et à la file `llm`, avec `buildPrompt` et l'adresse gRPC du recipe service, sans aucun service |
| `apps/job-runner`                      | une app Nest connectée à la file `llm`, avec un client LLM, sans aucun processor                                             |
| `apps/fake-llm-api`                    | un faux fournisseur LLM, compatible OpenAI                                                                                   |
| `packages/contracts`                   | les contrats gRPC, `events.ts` vide (chaque service y déclare ce qu'il publie) et le contrat du job `llm` (`jobs.ts`)        |
| `packages/messaging`                   | publier et consommer des événements NATS JetStream                                                                           |
| `packages/config`                      | la lecture des variables d'environnement, l'adresse de Redis                                                                 |
| `packages/eslint`, `packages/tsconfig` | les configurations partagées : ESLint, TypeScript strict                                                                     |

Les bases sont pré-remplies au premier lancement :

- `user-db` : `alice@example.com`, `bob@example.com` et `chloe@example.com`, mot de passe `password123`
- `recipe-db` : cinq recettes déjà enrichies de ces trois comptes (sur un volume vide seulement : vos recettes du TP 2 restent)

## Documentation

- [Démarrage](docs/getting-started.md) : commandes, ports, vérifications
- [Fournisseur LLM](docs/llm-provider.md) : faux fournisseur, vrai fournisseur
- [Conventions](docs/conventions.md) : monorepo, TypeScript, lint, commits
