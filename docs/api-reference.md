# Tower Conquest API Reference

## 1. Overview

The Tower Conquest API is a RESTful API built using Node.js, Express.js, Sequelize, and PostgreSQL. It handles user authentication, question sets, game sessions, players, and game results.

**Base URL (Local):**

`http://localhost:3001/api/v1`

**API Format:** JSON

## 2. Authentication

Protected endpoints use JSON Web Tokens (JWT).

Include the access token in the request header:

`Authorization: Bearer <your_access_token>`

Some endpoints require a specific user role, such as HOST or ADMIN.

The Results endpoint uses a separate Hub key:

`X-Hub-Key: <your_hub_key>`

## 3. Authentication Endpoints

### POST /auth/register

Registers a new user account.

**Request Body:** Depends on the registration validator.

**Success Response:** Returns the newly registered account.

### POST /auth/login

Authenticates a user and provides an access token.

**Request Body:** Depends on the login validator.

**Success Response:** Returns authentication information and a token.

### GET /auth/me

Retrieves information about the currently authenticated user.

**Authentication:** Required.

**Success Response:** Returns the current user's account information.

## 4. Health and Game Information

### GET /health

Checks whether the API is running.

**Authentication:** Not required.

### GET /game-info

Retrieves information about the Tower Conquest game.

**Authentication:** Not required.

## 5. Results Endpoint

### GET /results

Retrieves completed game results for the Library Game Hub.

**Authentication:** Requires the `X-Hub-Key` header.

## 6. Question Set Endpoints

All question set endpoints require an authenticated HOST or ADMIN account.

### GET /question-sets

Retrieves the list of question sets.

### POST /question-sets

Creates a new question set.

**Request Body:** Must follow the question set creation validator.

### GET /question-sets/:id

Retrieves a specific question set using its ID.

### PATCH /question-sets/:id

Updates an existing question set.

**Request Body:** Must follow the question set update validator.

### DELETE /question-sets/:id

Deletes a question set using its ID.

## 7. Game Session Endpoints

### POST /sessions

Creates a new game session.

**Authentication:** HOST or ADMIN required.

**Request Body:** Includes the question set ID according to the session validator.

### GET /sessions/:code

Retrieves a game session using its join code.

**Authentication:** Not required.

### PATCH /sessions/:code

Updates the status of a game session.

**Authentication:** HOST or ADMIN required.

**Request Body:** Must follow the session status validator.

## 8. Player Endpoints

### POST /sessions/:code/players

Allows an authenticated user to join a game session.

**Authentication:** Required.

**Request Body:** Must follow the player join validator.

### GET /sessions/:code/players

Retrieves the players in a game session.

**Authentication:** Not required.

## 9. User Management Endpoints

All user management endpoints require an authenticated ADMIN account.

### GET /users

Retrieves the list of registered users.

### PATCH /users/:id/role

Updates the role of a specific user.

**Authentication:** ADMIN required.

**Request Body:** Must follow the role validation rules.

## 10. Endpoint Summary

| Method | Endpoint | Access |
|---|---|---|
| POST | /auth/register | Public |
| POST | /auth/login | Public |
| GET | /auth/me | Authenticated |
| GET | /health | Public |
| GET | /game-info | Public |
| GET | /results | Hub Key |
| GET | /question-sets | HOST / ADMIN |
| POST | /question-sets | HOST / ADMIN |
| GET | /question-sets/:id | HOST / ADMIN |
| PATCH | /question-sets/:id | HOST / ADMIN |
| DELETE | /question-sets/:id | HOST / ADMIN |
| POST | /sessions | HOST / ADMIN |
| GET | /sessions/:code | Public |
| PATCH | /sessions/:code | HOST / ADMIN |
| POST | /sessions/:code/players | Authenticated |
| GET | /sessions/:code/players | Public |
| GET | /users | ADMIN |
| PATCH | /users/:id/role | ADMIN |

## 11. API Documentation

Interactive API documentation is available through Swagger UI.

**Local Swagger URL:**

`http://localhost:3001/api/v1/docs/`

OpenAPI JSON specification:

`http://localhost:3001/api/v1/openapi.json`

## 12. Notes

- All request and response bodies use JSON where applicable.
- Protected endpoints require valid authentication.
- Role-based access is enforced by the API middleware.
- Request validation is applied to endpoints that accept validated parameters or request bodies.
- Exact request fields and response structures are defined by the corresponding validators, controllers, and OpenAPI specification.
