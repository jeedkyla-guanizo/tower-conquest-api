# User Guide: Tower Conquest API

This guide explains how players, hosts, and admins use the Tower Conquest API.

**Base URL:** `https://tower-conquest-student.onrender.com/api/v1`

**API Documentation:** https://tower-conquest-student.onrender.com/api/v1/docs/

For local development, use `http://localhost:3001/api/v1`.

## Players

Players can register, log in, join game sessions, answer questions, and view their progress.

1. **Create an account:** Send `POST /auth/register` with the required account information. Check for `400 Bad Request` if the submitted information is invalid or missing, or `409 Conflict` if the account conflicts with existing data.
2. **Log in:** Send `POST /auth/login` with your login credentials. A successful request returns an authentication token. Check for `400 Bad Request` if the credentials are invalid.
3. **View your account:** Send `GET /auth/me` with the JWT in the `Authorization: Bearer <token>` header. Check for `401 Unauthorized` if the token is missing or invalid.
4. **Join a game:** Send `POST /sessions/:code/players` with a valid session code and authentication token. Check for `400 Bad Request`, `401 Unauthorized`, `404 Not Found`, or `409 Conflict` if the request cannot be completed.
5. **View players:** Send `GET /sessions/:code/players` to see the players in the session. Check for `400 Bad Request` if the session code is invalid or `404 Not Found` if the session does not exist.
6. **View the current question:** Send `GET /sessions/:code/question` to retrieve the current question. Check for `400 Bad Request` or `404 Not Found` if the session or question is unavailable.
7. **Submit an answer:** Send `POST /sessions/:code/answers` with the selected answer and authentication token. Check for `400 Bad Request`, `401 Unauthorized`, `404 Not Found`, or `409 Conflict` if the answer cannot be submitted.
8. **View the leaderboard:** Send `GET /sessions/:code/leaderboard` to see player rankings. Check for `400 Bad Request` if the request parameters are invalid or `404 Not Found` if the session does not exist.

## Hosts

Hosts can create question sets, add questions, and manage game sessions.

1. **View question sets:** Send `GET /question-sets` with a Host or Admin authentication token. Check for `401 Unauthorized` if the token is missing or invalid, or `403 Forbidden` if the account does not have permission.
2. **Create a question set:** Send `POST /question-sets` with the question set details. Check for `400 Bad Request` if required information is invalid.
3. **Add questions:** Send `POST /question-sets/:id/questions` with the question details. Check for `400 Bad Request` if the submitted information is invalid or `404 Not Found` if the question set does not exist.
4. **View questions:** Send `GET /question-sets/:id/questions` to retrieve the questions in a question set.
5. **Update or delete a question:** Use `PATCH /question-sets/:id/questions/:questionId` to update a question or `DELETE /question-sets/:id/questions/:questionId` to remove it.
6. **Create a game session:** Send `POST /sessions` with the question set ID. Check for `400 Bad Request` if the question set information is invalid.
7. **Share the session code:** Share the generated session code with players so they can join the game.
8. **View a session:** Send `GET /sessions/:code` to check the session details and status.
9. **Update a session:** Send `PATCH /sessions/:code` with the session information or status to manage the game. Check for `400 Bad Request` if the update information is invalid or `404 Not Found` if the session does not exist.

Use a Host or Admin account for these operations. Include the JWT in the `Authorization: Bearer <token>` header for protected endpoints.

## Admins

Admins can view user accounts and update user roles.

1. **View users:** Send `GET /users` with an Admin authentication token to retrieve the list of users. Check for `401 Unauthorized` if the token is missing or invalid, or `403 Forbidden` if the account is not an Admin.
2. **Update a user role:** Send `PATCH /users/:id/role` with the new role information. Check for `400 Bad Request` if the role information is invalid or `404 Not Found` if the user does not exist.

Include the JWT in the `Authorization: Bearer <token>` header for both endpoints. Only Admin accounts can access these operations.

## Library Game Hub

The Library Game Hub can retrieve completed game results using the results endpoint.

1. **Request game results:** Send `GET /results` with the required `X-Hub-Key` header.
2. **Filter results:** Add the optional `since` query parameter to retrieve results completed after a specified date and time.
3. **Check the response:** A successful request returns completed game session results, including player scores and rankings.

Check for `401 Unauthorized` if the Hub API key is missing or invalid, or `400 Bad Request` if the `since` value is invalid.

Keep the Hub API key secure and do not expose it in public code or screenshots.

## When Something Goes Wrong

| Status Code | Meaning | What to Do |
|---|---|---|
| 400 Bad Request | The request contains invalid or missing information. | Check the request body, parameters, and required fields. |
| 401 Unauthorized | Authentication is missing or invalid. | Log in again and use a valid token. |
| 403 Forbidden | The account does not have permission. | Use an account with the required role. |
| 404 Not Found | The requested resource does not exist. | Check the resource ID or session code. |
| 409 Conflict | The request conflicts with existing data. | Check for duplicate records or answers. |
| 500 Internal Server Error | An unexpected server error occurred. | Try again later. If the problem continues, report it to the developer. |

For the complete endpoint details and request examples, visit the [Tower Conquest API Documentation](https://tower-conquest-student.onrender.com/api/v1/docs/).