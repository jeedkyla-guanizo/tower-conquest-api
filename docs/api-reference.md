# API reference: Tower Conquest API 1.0.0

Generated from `src/docs/openapi.yaml` by `npm run docs:api`. Base URL: `/api/v1`. Try every endpoint in Swagger UI at `/api/v1/docs/`.

Every error answers `{ "error": { "code": "...", "message": "..." } }`. "Login" means the header `Authorization: Bearer <token>`.

## Hub Contract

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/health` | Check API and database health | nothing | 200, 503 |
| GET | `/game-info` | Get game information for the Hub | nothing | 200 |
| GET | `/results` | Get finished games, players, and podium results | X-Hub-Key | 200, 400, 401 |

## Accounts

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| POST | `/auth/register` | Register a PLAYER account | nothing | 201, 400, 409 |
| POST | `/auth/login` | Log in with school ID and password | nothing | 200, 400, 401 |
| GET | `/auth/me` | Get the currently authenticated account | login | 200, 401 |
| GET | `/users` | List all registered users | login | 200, 401, 403 |
| PATCH | `/users/{id}/role` | Update a user's role | login | 200, 400, 401, 403, 404 |

## Question Sets

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/question-sets` | List question sets | login | 200, 400, 401, 403 |
| POST | `/question-sets` | Create a question set | login | 201, 400, 401, 403 |
| GET | `/question-sets/{id}` | Get a question set by ID | login | 200, 400, 401, 403, 404 |
| PATCH | `/question-sets/{id}` | Update a question set | login | 200, 400, 401, 403, 404 |
| DELETE | `/question-sets/{id}` | Delete a question set | login | 204, 401, 403, 404 |
| PUT | `/question-sets/{id}/cover` | Upload or replace a question set cover | login | 200, 400, 401, 403, 404 |

## Questions

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/question-sets/{id}/questions` | List questions in a question set | login | 200, 400, 401, 403, 404 |
| POST | `/question-sets/{id}/questions` | Add a question to a question set | login | 201, 400, 401, 403, 404 |
| PATCH | `/question-sets/{id}/questions/{questionId}` | Update a question and/or its choices | login | 200, 400, 401, 403, 404 |
| DELETE | `/question-sets/{id}/questions/{questionId}` | Delete a question from a question set | login | 204, 400, 401, 403, 404 |

## Sessions

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| POST | `/sessions` | Create a new game session | login | 201, 400, 401, 403 |
| GET | `/sessions/{code}` | Get a game session by join code | nothing | 200, 400, 404 |
| PATCH | `/sessions/{code}` | Update a game session status or current position | login | 200, 400, 401, 403, 404 |
| GET | `/sessions/{code}/question` | Get the current question for a game session | nothing | 200, 400, 404 |

## Answers

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| POST | `/sessions/{code}/answers` | Submit an answer to the current game question | login | 201, 400, 401, 404, 409 |

## Leaderboard

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/sessions/{code}/leaderboard` | Get the leaderboard for a game session | nothing | 200, 400, 404 |

## Players

| Method | Path | What it does | Needs | Answers |
|---|---|---|---|---|
| GET | `/sessions/{code}/players` | List players in a game session | nothing | 200, 400, 404 |
| POST | `/sessions/{code}/players` | Join a game session as a player | login | 200, 201, 400, 401, 404 |

