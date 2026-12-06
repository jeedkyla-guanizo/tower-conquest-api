# SE2 Handoff: Building the Tower Conquest Frontend

## Connection

| Item | Value |
|---|---|
| Base URL (production) | To be added after deployment |
| Base URL (local) | `http://localhost:3001/api/v1` |
| Contract | Hub Contract v1.3; Swagger UI at `/docs/`; OpenAPI file at `src/docs/openapi.yaml` |
| CORS | Add the frontend's actual URL to `CORS_ORIGINS` in the backend environment variables. |
| Login | Send POST `/auth/login` with the required login information. Store the returned token securely and send it with protected requests using the `Authorization: Bearer <token>` header, according to the authentication implementation. |
| First request | The local server must be running before sending requests. After deployment on a free hosting service, the first request may take longer if the server is starting from sleep. |

## Screens and the Endpoints They Use

| Screen | Endpoints |
|---|---|
| Registration and Login | POST `/auth/register`, POST `/auth/login` |
| Player Profile | GET `/auth/me` |
| Question Set Management | GET `/question-sets`, POST `/question-sets`, GET `/question-sets/:id`, PATCH `/question-sets/:id`, DELETE `/question-sets/:id` |
| Game Lobby | POST `/sessions`, GET `/sessions/:code`, PATCH `/sessions/:code` |
| Join Game | POST `/sessions/:code/players` |
| Player List | GET `/sessions/:code/players` |
| Admin User Management | GET `/users`, PATCH `/users/:id/role` |
| Game Results | GET `/results` |

## Known Limits and the SE2 Backlog

1. **Frontend integration:** Connect the frontend screens to the backend endpoints and handle API responses properly.
2. **Authentication handling:** Implement secure token storage, protected screens, and login expiration handling.
3. **Gameplay integration:** Connect the game interface to session and player data and verify the complete gameplay flow.

## Important Notes for SE2

- Check the Swagger UI before integrating endpoints.
- Use the correct HTTP method and request path.
- Send authentication credentials when accessing protected endpoints.
- Handle errors such as 400, 401, 403, and 404.
- Do not expose JWT secrets or the Hub API key in frontend code.
- Confirm the production URL and CORS settings after deployment.