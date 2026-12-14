# Tower Conquest API

[![CS 313 check](https://github.com/jeedkyla-guanizo/tower-conquest-api/actions/workflows/check.yml/badge.svg)](https://github.com/jeedkyla-guanizo/tower-conquest-api/actions/workflows/check.yml)

Backend API for **Tower Conquest**, a tournament game for the SorSU Bulan Campus library.
CS 313 Software Engineering 1, A.Y. 2026-2027.

- Developer: Jeed Kyla Guanizo (jeedkyla-guanizo), BSCS 3-2
- Group and game concept: 10 Tower Conquest

This is my own build of my group's game concept. Every commit in this repository was made by me, with Git, on my own computer or in my own Codespace.

## Tech stack

| Layer | Tool |
|---|---|
| Runtime | Node.js 22 LTS or newer |
| Web framework | Express 5 |
| Database | PostgreSQL 16 or newer |
| ORM and migrations | Sequelize 6 with sequelize-cli |

## Setup

```
git clone [repository-url]
cd [folder-name]
npm install
```

Copy `.env.example` to `.env`, then put your own PostgreSQL password in `DB_PASSWORD`.

```
npm run db:create     (first time only)
npm run db:migrate
npm run db:seed
npm run db:check
npm run dev
```
## How to run the tests

Run all automated tests:

```bash
npm test
```

Run tests with the coverage report:

```bash
npm run test:coverage
```

The automated tests use a separate test database named `<DB_NAME>_test`. Before each test run, the test database is rebuilt using the migrations and seed data. Your development database is kept separate.

The project uses Jest for unit and API tests, with Supertest for HTTP endpoint testing.

## Demo accounts

Use the following demo password for the seeded user accounts:

- Demo password: `kyy212121`

All demo accounts use this password only if their password_hash was previously null.

## Environment variables

| Key | Example | Purpose |
|---|---|---|
| NODE_ENV | development | Which config block to use |
| PORT | 3001 | Port the API listens on (the library assigns the final port at deployment) |
| DB_HOST | 127.0.0.1 | PostgreSQL host |
| DB_PORT | 5432 | PostgreSQL port |
| DB_NAME | your_game_slug | Database name: your game slug, with underscores |
| DB_USER | postgres | Database user |
| DB_PASSWORD | (your own) | Database password. Never commit this. |
| HUB_API_KEY | dev-hub-key | Key the Library Game Hub sends to read results. The library gives the real one at deployment. |

## Endpoints (Hub Contract v1.2)

Base URL: `http://localhost:3001/api/v1`
Live API: https://tower-conquest-student.onrender.com/api/v1
API Documentation: https://tower-conquest-student.onrender.com/api/v1/docs/

| Method | Path | Purpose | Success | who may call |
|---|---|---|---|---|
| GET | /health | Is the API up and can it reach the database? | 200 (503 when the database is down) | Anyone (public) |
| GET | /game-info | Slug, name, group, developer, description, player limits, version | 200 | Anyone (public) |
| GET | /results | Finished games, every player, and the top 3. Needs the `X-Hub-Key` header. Optional `?since=` | 200 (401 without the key) | Anyone with valid X-Hub-Key | 
| GET | /question-sets | List question sets | 200 | HOST, ADMIN |
| POST| /question-sets | Create a question set | 201 | HOST, ADMIN |
| GET | /question-sets/:id | Get a question set | 200 | HOST, ADMIN |
| PATCH | /question-sets/:id | Update a question set | 200 | HOST, ADMIN |
| DELETE | /question-sets/:id | Delete a question set | 204 | HOST, ADMIN |
| POST | /sessions | Create a game session | 201 | HOST, ADMIN |
| GET | /sessions/:code | View a session | 200 | Anyone (public) |
| PATCH | /sessions/:code | Update a session | 200 | HOST, ADMIN |
| POST | /sessions/:code/players | Join a session | 201 (or 200 if already joined) | Authenticated users |
| GET | /sessions/:code/players | List session players | 200 | Anyone (public) | 

## What "completed" means in my game

A player has completed the game when they correctly answer all the questions and became the first to reach the last level of the session ends.

## Tables

users
game_sessions
leaderboard
game_settings

## Database scripts

| Command | What it does |
|---|---|
| npm run db:migrate | Runs migrations that have not run yet |
| npm run db:migrate:status | Lists every migration as up or down |
| npm run db:seed | Loads the seed data |
| npm run db:check | Counts the rows in every table |
| npm run db:reset | Empties the database, rebuilds every table and reloads the seed data |
| npm run check | Runs the same automatic check that GitHub runs after every push |

## Deploying to Render

The Tower Conquest API is deployed on Render using the project's Blueprint configuration.

- Live API: https://tower-conquest-student.onrender.com/api/v1
- Health Check: https://tower-conquest-student.onrender.com/api/v1/health
- API Documentation: https://tower-conquest-student.onrender.com/api/v1/docs/

The deployed service uses a PostgreSQL database and environment variables configured in the Render Dashboard. Secret values such as `HUB_API_KEY`, `JWT_SECRET`, and database credentials must not be committed to the repository.