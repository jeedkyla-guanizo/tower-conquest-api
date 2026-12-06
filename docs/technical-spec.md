# Technical Specification: Tower Conquest API

Version 1.0.0, SE1 final build. Developer: Jeed Kyla Guanizo (jeedkyla-guanizo), BSCS 3-2. Group: 10.

## 1. Purpose and Scope

Tower Conquest is a game project supported by a backend API. Players can create accounts, log in, and join game sessions. Hosts can prepare question sets and manage game sessions, while admins can manage user accounts and roles.

The Library Game Hub can retrieve completed game results through the results endpoint.

SE1 covers the backend API, database, authentication, validation, testing, and API documentation. SE2 will add the frontend application and connect its screens to the backend endpoints.

## 2. Architecture

![Architecture](diagrams/architecture.png)

A request enters the Express application and passes through middleware such as JSON parsing, CORS, and request logging. It is then directed to the appropriate route. Depending on the endpoint, authentication and role checks, validation, controllers, services, repositories, and models handle the request. The application returns a response through the error-handling middleware when needed.

| Layer | Folder | Responsibility | Never |
|---|---|---|---|
| Routes | `src/routes` | Defines API endpoints and connects middleware to controllers. | Contain database queries or business logic. |
| Validators | `src/validators` | Checks request data before it reaches the controller. | Handle database operations. |
| Controllers | `src/controllers` | Receives requests, calls the required service, and sends responses. | Contain large amounts of business logic. |
| Services | `src/services` | Handles application rules and business logic. | Directly handle Express response objects. |
| Repositories | `src/repositories` | Handles database access and queries. | Handle HTTP request and response objects. |
| Models | `src/models` | Defines database tables, fields, and model associations using Sequelize. | Handle API routes or user interface logic. |

## 3. Data

The database contains seven tables: `users`, `question_sets`, `sessions`, `players`, `game_sessions`, `game_settings`, and `leaderboard`.

See the [Data Dictionary](data-dictionary.md) for the table fields, descriptions, and relationships.

![ERD](diagrams/erd.png)

The database uses constraints to protect data consistency. These include unique constraints for account identifiers and join codes, and a unique constraint on `game_sessions` for the `game_id` and `user_id` combination to prevent one account from taking multiple seats in the same game.

Foreign-key relationships connect related records. Database constraint errors are handled through `src/errors/constraint-map.js` so that database errors can be translated into consistent API errors.

## 4. Security

| Concern | Decision |
|---|---|
| Passwords | Passwords are stored as bcrypt hashes. Plain-text passwords and password hashes are not included in normal account responses. |
| Login and tokens | Users log in through the authentication endpoints and receive a JWT for protected requests. |
| Roles | The API uses role-based access control. Protected routes check whether the authenticated user has the required role, such as HOST or ADMIN. |
| Input | Validators check request data before it is processed by the application. |
| Your game's trust boundary | The server checks account identity, roles, session information, and submitted data instead of trusting the client to decide these values. |
| Browsers (CORS) | CORS uses the configured `CORS_ORIGINS` environment variable to allow approved frontend origins. |
| The Hub | The `/results` endpoint requires the `X-Hub-Key` header to authorize access to game results. |

The JWT secret and other sensitive configuration values are stored in environment variables and must not be committed to the repository.

## 5. Quality

The project has 27 passing Jest tests across five test files. The tests include unit tests using Jest mocks and HTTP tests using Supertest.

The measured line coverage is 60.56%.

The Postman collection contains 57 requests. The latest automatic check reported 14 failed requests, mainly because some protected question-set requests returned 401 Unauthorized.

The latest `npm run check` result was 47 passed and 5 failed. The remaining failures include Postman authentication, completing a game through the collection, the live API URL, and documentation requirements.

These results show that testing and verification are still in progress.

## 6. Deployment

The project is prepared for deployment as a Render web service with a PostgreSQL database.

The application uses environment variables for database settings, authentication secrets, CORS configuration, and other required values. The deployed service must use its assigned hosting port and connect to the hosted PostgreSQL database.

**Deployment status:** Not yet deployed. The production API address and final start command will be added after deployment and verification.

A free hosting plan may have resource and availability limits. The first request may take longer if the service needs to start after being inactive.

## 7. Decisions and Their Reasons

| Decision | Reason | Alternative Not Taken |
|---|---|---|
| Use PostgreSQL with Sequelize | Provides structured relational data and model associations. | Store all game data in separate unstructured files. |
| Use bcrypt and JWT authentication | Protects passwords and supports authenticated API requests. | Store plain-text passwords or rely on an unverified client identity. |
| Use OpenAPI and Swagger UI | Makes API endpoints easier to understand, review, and test. | Document endpoints only through informal notes. |