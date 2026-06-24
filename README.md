# sv

Everything you need to build a Svelte project, powered by [`sv`](https://github.com/sveltejs/cli).

## Creating a project

If you're seeing this, you've probably already done this step. Congrats!

```sh
# create a new project
npx sv create my-app
```

To recreate this project with the same configuration:

```sh
# recreate this project
npx sv@0.16.1 create --template minimal --types ts --add prettier eslint drizzle="database:postgresql+postgresql:postgres.js+docker:no" sveltekit-adapter="adapter:node" --install npm darkade
```

## Local development

The app needs a Postgres database. There are two ways to run things — pick one.

### Option A — Postgres in Docker, app on your machine (recommended if you have Node)

Faster hot-reload. Run the database in Docker and the app natively:

```sh
docker compose up -d          # starts Postgres only (docker-compose.yml)
cp .env.example .env          # then fill in the values (see .env.example)
npm install
npm run db:push               # apply the schema
npm run dev                   # http://localhost:5173
```

### Option B — Everything in Docker (no local Node needed)

One command starts Postgres **and** the app:

```sh
docker compose -f docker-compose.full.yml up --build   # http://localhost:5173
```

Both options share the same `db_data` volume, so your database carries over
between them. See `ACCESSIBILITY.md` for the project's accessibility standard.

Stop containers with `docker compose down` (add `-v` to also wipe the database).

## Building

To create a production version of your app:

```sh
npm run build
```

You can preview the production build with `npm run preview`.

> To deploy your app, you may need to install an [adapter](https://svelte.dev/docs/kit/adapters) for your target environment.
