# SE2 Handoff: Building the Tower Conquest Frontend

## Connection

| Item | Value |
|---|---|
| Base URL (production) | `https://tower-conquest-student.onrender.com/api/v1` |
| Base URL (local) | `http://localhost:3001/api/v1` |
| API Documentation | [Swagger UI](https://tower-conquest-student.onrender.com/api/v1/docs/) |
| OpenAPI File | `src/docs/openapi.yaml` |
| Contract | Hub Contract v1.3 |
| CORS | Add the frontend's actual URL to `CORS_ORIGINS` in the Render environment variables. |
| Login | Send `POST /auth/login` with the required login information. The response provides a JWT authentication token. |
| Authentication | Send the token with protected requests using the `Authorization: Bearer <token>` header. |
| First Request | The Render free service may take longer to respond after inactivity because it can start from sleep. Wait for the service to become available before retrying. |

## Screens and the Endpoints They Use

| Screen | Endpoints |
|---|---|
| Registration | POST `/auth/register` |
| Login | POST `/auth/login` |
| Player Profile | GET `/auth/me` |
| Question Set List | GET `/question-sets` |
| Question Set Management | POST `/question-sets`, GET `/question-sets/:id`, PATCH `/question-sets/:id`, DELETE `/question-sets/:id` |
| Question Management | GET `/question-sets/:id/questions`, POST `/question-sets/:id/questions`, PATCH `/question-sets/:id/questions/:questionId`, DELETE `/question-sets/:id/questions/:questionId` |
| Game Lobby | POST `/sessions`, GET `/sessions/:code`, PATCH `/sessions/:code` |
| Join Game | POST `/sessions/:code/players` |
| Player List | GET `/sessions/:code/players` |
| Current Question | GET `/sessions/:code/question` |
| Submit Answer | POST `/sessions/:code/answers` |
| Leaderboard | GET `/sessions/:code/leaderboard` |
| Admin User Management | GET `/users`, PATCH `/users/:id/role` |
| Game Results | GET `/results` |

Protected endpoints require the appropriate user role and a JWT authentication token. The Game Results endpoint requires the `X-Hub-Key` header.

## Known Limits

1. **No frontend yet:** The backend API is deployed, but the SE2 frontend still needs to be built and connected.
2. **CORS configuration:** The frontend URL must be added to `CORS_ORIGINS` in the Render environment variables before browser-based requests can work.
3. **Render free service:** The service may sleep after inactivity, so the first request can take longer.
4. **Hub API key:** The Game Results endpoint requires a valid `X-Hub-Key` header.

## Prioritized SE2 Backlog

1. **High Priority – Frontend Setup:** Build the frontend application and connect it to the production API.
2. **High Priority – Authentication:** Implement registration, login, protected screens, and JWT handling.
3. **High Priority – Gameplay:** Build the game lobby, player joining, question display, and answer submission screens.
4. **Medium Priority – Host Features:** Build question set and question management screens.
5. **Medium Priority – Results:** Display the leaderboard and completed game results.
6. **Medium Priority – Admin Features:** Build user management and role update screens.
7. **Final Priority – Testing:** Test all frontend screens, API connections, error handling, and CORS configuration.

## Important Notes for SE2

- Check the Swagger UI before integrating endpoints: https://tower-conquest-student.onrender.com/api/v1/docs/
- Use the correct HTTP method and request path for every API request.
- Send the JWT using the `Authorization: Bearer <token>` header for protected endpoints.
- Use the appropriate account role for Host and Admin operations.
- Send the `X-Hub-Key` header when requesting game results.
- Handle API errors such as 400, 401, 403, 404, 409, and 500.
- Add the frontend's actual URL to `CORS_ORIGINS` in Render before testing browser requests.
- Never expose JWT secrets, passwords, or the Hub API key in frontend code.
- Use environment variables for sensitive configuration values.