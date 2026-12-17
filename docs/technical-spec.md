# Technical Specification: Tower Conquest API

Version 1.0.0, SE1 final build. Developer: Jeed Kyla Guanizo (jeedkyla-guanizo), BSCS 3-2. Group: 10.

## 1. Purpose and Scope

Tower Conquest is a game project supported by a backend API. Players can create accounts, log in, and join game sessions. Hosts can prepare question sets and manage game sessions, while admins can manage user accounts and roles.

The Library Game Hub can retrieve completed game results through the results endpoint.

SE1 covers the backend API, database, authentication, validation, testing, and API documentation. SE2 will add the frontend application and connect its screens to the backend endpoints.

## 2. Architecture

![Architecture](diagrams/architecture.png)

Tower Conquest uses a layered backend architecture built with Node.js, Express 5, Sequelize, and PostgreSQL. The application is organized into separate folders for routing, middleware, validation, controllers, services, repositories, and database models.

The API starts through src/server.js, which loads the environment configuration and starts the Express application. The application setup is handled by src/app.js, where middleware such as Morgan, Helmet, JSON parsing, and CORS is configured.

Incoming requests are directed through the route modules under /api/v1. Public endpoints are registered before the current-user middleware. Other routes use JWT-based authentication and role-based authorization where required. Request validation is performed before requests reach the relevant controllers.

Controllers handle HTTP requests and responses, while services contain application rules and business logic. Repositories handle database queries using Sequelize models. The models define the database tables and their relationships.

Errors are handled by centralized error-handling middleware, which returns consistent JSON error responses. The application also provides OpenAPI documentation through Swagger UI.

| Layer | Folder | Responsibility | Never |
|---|---|---|---|
| Application | `src/app.js, src/server.js` | Configures the Express application, middleware, routes, and server startup. | Contain the main database business rules. |
| Routes | `src/routes` | Defines API endpoints and connects routes to middleware and controllers. | Contain database queries or extensive business logic. |
| Middlewares | `src/middlewares` | Handles authentication, request validation, not-found responses, and centralized error handling. | Replace application business logic. |
| Validators | `src/validators` | Validates incoming request data using express-validator.| Perform database operations. |
| Controllers | `src/controllers` | Handles HTTP requests and responses and coordinates with services. | Contain extensive business logic or direct database queries. |
| Services | `src/services` | Implements application rules and coordinates application operations. | Directly handle Express response objects. |
| Repositories | `src/repositories` | Handles database queries and data access using Sequelize models. | Handle HTTP request and response objects. |
| Models | `src/models` | Defines database tables, fields, and Sequelize relationships. | Handle API routes or user interface logic. |
|Security | `src/security` | Handles password hashing and JWT token operations. | Expose password hashes or secret values in API responses.|
|Configuration | `src/config` | Manages environment settings and database configuration. | Store exposed credentials in source code.|
|Errors | `src/errors` | Defines application errors and maps database constraint errors to API responses. | Expose internal server details to API clients.|

The database uses seven Sequelize models: User, QuestionSet, GameSession, Player, Question, Choice, and Answer. Their associations define the relationships used by the application.

This architecture separates the responsibilities of each component, making the backend easier to maintain, test, and extend.

## 3. Data

The database contains ten tables: users, question_sets, questions, choices, sessions, players, answers, game_sessions, game_settings, and leaderboard.

The current game workflow uses the users, question_sets, questions, choices, sessions, players, and answers tables. The game_sessions table is retained as a legacy table and is no longer used by the current game session workflow.

See the Data Dictionary for the table fields, descriptions, and database constraints.

![ERD](diagrams/erd.png)

The database uses primary keys, foreign keys, and unique constraints to maintain data consistency. These include unique session join codes, unique player nicknames within a session, and a unique constraint on the combination of player_id and question_id in the answers table to prevent duplicate answers.

Foreign-key relationships connect related records and define how changes or deletions affect dependent records. Database constraint errors are handled through src/errors/constraint-map.js to provide consistent API error responses.

## 4. Security

| Concern | Decision |
|---|---|
| Passwords | Passwords are hashed using bcrypt before they are stored in the database. |
| Authentication | Users log in through the authentication endpoints and receive a JWT for protected requests. |
| Authorization | Protected routes use role-based access control to check whether the authenticated user has the required role, such as HOST or ADMIN. |
| Input validation | Request data is validated before it is processed by the application. |
| Trust boundary | The server verifies account identity, roles, session information, and submitted data instead of relying on client-provided values. |
| CORS | CORS uses the `CORS_ORIGINS` environment variable to allow approved frontend origins. |
| Library Game Hub | The `/results` endpoint requires the `X-Hub-Key` header to authorize access to game results. |

The JWT secret, database credentials, and other sensitive configuration values are stored in environment variables and must not be committed to the repository.

## 5. Quality

The project has 94 passing Jest tests across 16 test files. The tests include unit tests using Jest mocks and HTTP tests using Supertest.

The measured line coverage is 89.79%.

The Postman collection contains 92 requests and 61 tests. The latest automatic check confirmed that all 92 requests passed on a fresh database.

The latest `npm run check` result was 53 passed and 1 failed. The remaining failure is caused by unfinished descriptions in `docs/data-dictionary.md`.

The automatic check also verified the database migrations, seed data, authentication, game workflow, CORS configuration, OpenAPI documentation, and live Render API.

## 6. Deployment

The Tower Conquest API is deployed as a Render web service with a hosted PostgreSQL database.

Live API:

https://tower-conquest-student.onrender.com/api/v1

API Documentation:

https://tower-conquest-student.onrender.com/api/v1/docs/

The application uses environment variables for database configuration, authentication secrets, CORS settings, and other required values. Sensitive configuration values are not committed to the repository.

The deployed service uses the configured start command and connects to the hosted PostgreSQL database.

The free hosting plan may have resource and availability limits. The service may take longer to respond when starting after a period of inactivity.s

## 7. Decisions and Their Reasons

| Decision | Reason | Cost Accepted |
|---|---|---|
| Use PostgreSQL with Sequelize | Provides structured relational data and model associations. | Requires database configuration and migration management. |
| Use bcrypt and JWT authentication | Protects user passwords and supports authenticated API requests. | Requires secure secret management and token handling. |
| Use Express 5 with a layered architecture | Separates routes, controllers, services, repositories, and models for easier maintenance. | Requires more files and organized coordination between layers. |
| Use OpenAPI and Swagger UI | Makes API endpoints easier to understand, review, and test. | Requires keeping the API documentation updated. |
| Use Render with hosted PostgreSQL | Makes the API accessible online without maintaining a personal server. | The free hosting plan may sleep after inactivity and may have resource limits. |
| Use Postman and Jest for testing | Helps verify API behavior, authentication, and game workflows. | Requires time to maintain test cases and collections.