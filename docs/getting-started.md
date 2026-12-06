# Démarrage

Prérequis : Node 24 ou plus, 26 recommandé (`nvm use` ou `fnm use` lit `.nvmrc`), pnpm 11, Docker.

## Mode développement

L'infrastructure tourne dans Docker, les apps en local avec rechargement à chaud :

```sh
pnpm install
pnpm secret   # JWT_SECRET, écrit dans .env
pnpm infra    # user-db, recipe-db, Redis et NATS
pnpm dev      # compile les packages, puis lance toutes les apps en watch
```

Pour une seule app : `pnpm --filter @recipes/gateway dev`.

Une modification dans `packages/` est recompilée à la volée, mais les apps qui l'utilisent doivent être relancées.

## Tout dans Docker

```sh
docker compose up -d --build
```

Les bases ne sont remplies par les fixtures qu'au premier lancement, sur un volume vide. Pour repartir de zéro : `docker compose down -v`.

## Ports

| Service       | Port local |
| ------------- | ---------- |
| gateway       | 3000       |
| user (gRPC)   | 50051      |
| recipe (gRPC) | 50052      |
| user-db       | 27018      |
| recipe-db     | 27019      |
| redis         | 6379       |
| nats          | 4222       |
| front         | 5173       |
| fake-llm-api  | 4010       |

Le monitoring NATS répond sur http://localhost:8222 : par exemple `/jsz?streams=true`, les messages de chaque stream.

Un port déjà pris ? Ajoutez les variables dans le `.env` **à la racine** du monorepo, puis relancez `pnpm infra` et `pnpm dev`. Un port de service se change **avec** l'adresse qui l'utilise :

| Port à changer    | Variables à ajouter, par exemple                                                    |
| ----------------- | ----------------------------------------------------------------------------------- |
| gateway           | `GATEWAY_PORT=3100` et `VITE_API_URL=http://localhost:3100` (pour le front)         |
| user (gRPC)       | `USER_GRPC_PORT=50151` et `USER_GRPC_URL=localhost:50151` (pour la gateway)         |
| recipe (gRPC)     | `RECIPE_GRPC_PORT=50152` et `RECIPE_GRPC_URL=localhost:50152` (pour la gateway)     |
| user-db           | `USER_DB_PORT=27118` : Compose et le user service le lisent tous les deux           |
| recipe-db         | `RECIPE_DB_PORT=27119` : Compose et le recipe service le lisent tous les deux       |
| front             | `pnpm --filter @recipes/front dev --port 5273`                                      |
| redis             | `REDIS_PORT=6380` et `REDIS_URL=redis://localhost:6380` (enricher, job runner)      |
| nats              | `NATS_PORT=4223` et `NATS_URL=nats://localhost:4223` (recipe, enricher, job runner) |
| nats (monitoring) | `NATS_MONITOR_PORT=8223`, puis `localhost:8223` dans les `curl`                     |
| fake-llm-api      | `PORT=4110 pnpm dev` et `LLM_BASE_URL=http://localhost:4110/v1` (job runner)        |

> Depuis le TP 2, `MONGO_URL` n'est plus lu : remplacez-le par `USER_DB_PORT` si vous l'aviez ajouté au TP 1.

## Vérifier

```sh
pnpm lint          # ESLint sur tout le monorepo
pnpm typecheck     # TypeScript strict
pnpm format:check  # Prettier
```
