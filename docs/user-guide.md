# User Guide: Tower Conquest API

This guide explains how players, hosts, and admins use the Tower Conquest API.

**Base URL:** `http://localhost:3001/api/v1`

The API documentation can be viewed through Swagger UI at `/docs/`.

## Players

1. **Create an account:** Send a POST request to `/auth/register` with the required account information.
2. **Log in:** Send a POST request to `/auth/login` to access your account and receive an authentication token.
3. **View your account:** Use GET `/auth/me` to check your authenticated user information.
4. **Join a game:** Send a POST request to `/sessions/:code/players` using the session join code.
5. **View players:** Use GET `/sessions/:code/players` to see the players who joined the session.

Players can use their account to join a game session. Their progress and scores are stored through the player and session data supported by the API.

## Hosts

1. **Prepare question sets:** Use the question-set endpoints to create, view, update, and delete question sets.
2. **Create a game session:** Send a POST request to `/sessions` with the required question-set information.
3. **Share the join code:** Give players the session code so they can join the game.
4. **Manage the session:** Use PATCH `/sessions/:code` to update the session status.
5. **View the session:** Use GET `/sessions/:code` to retrieve session information.

Hosts and admins are allowed to manage question sets and create or update game sessions.

## Admins

Admins can manage user accounts and roles.

- GET `/users` – View the list of users.
- PATCH `/users/:id/role` – Update a user's role.

Admin-only routes require an authenticated account with the ADMIN role.

## The Library Game Hub

The Library Game Hub can retrieve game results through:

- GET `/results`
- Required header: `X-Hub-Key`
- Optional query parameter: `since`

The `X-Hub-Key` header is used to authorize access to the results endpoint. The `since` parameter can be used to request results from a specified point in time. The exact response fields should be checked in the API documentation.

## When Something Goes Wrong

The API returns error responses when a request is invalid, unauthorized, or cannot be completed.

Common problems include:

- **400 Bad Request:** The submitted information is missing or invalid.
- **401 Unauthorized:** The request does not have valid authentication.
- **403