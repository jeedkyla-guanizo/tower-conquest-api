# Development journey: Tower Conquest API

Student: Jeed Kyla Guanizo · Section: 3-2 · Group: 10

One entry per milestone, written the week you did it. Newest at the bottom.

## M1 · Accounts, passwords and tokens
- Dates worked: Nov 4 to Nov 7, 2026 · Time spent: 4 hours
- Goal: Prepare the Tower Conquest API for secure user authentication using passwords and JWT.
- What I built: Installed the required packages, prepared the Weeks 12–18 project kit, configured JWT environment variables, and prepared the user model and repository for password-based login.
- Evidence: No pull request yet · Commit: 15700db
- Problem I hit: npm audit reported dependency vulnerabilities after installing the packages.
- How I solved it: I checked the warnings and avoided using npm audit fix --force because it could cause compatibility problems.
- Decision I made and why: I stored the JWT secret in .env and added .env to .gitignore to protect sensitive information. The trade-off is that the secret must be configured separately in each environment.
- Changes to my design set: None so far.
- What I would explain to a classmate: Password hashing protects user passwords, while JWT helps verify a user's identity when accessing protected API routes.

## M2 · The question bank
- Dates worked: To be completed
- Goal: Build the question bank for Tower Conquest.
- What I built: Created and organized the question-set API endpoints and their validation.
- Evidence: Add your commit or pull request.
- Problem I hit: Some API requests returned errors during testing.
- How I solved it: Checked the routes, middleware, validation, and database configuration.
- Decision I made and why: Used validation to prevent incomplete or invalid question-set data.
- Changes to my design set: Updated the question-set API design.
- What I would explain to a classmate: API validation helps make sure that submitted data follows the required format.

## M3 · Gameplay
- Dates worked: To be completed
- Goal: Prepare the session and player features for Tower Conquest.
- What I built: Worked on session creation, joining sessions, and player-related endpoints.
- Evidence: Add your commit or pull request.
- Problem I hit: Some session and player requests needed troubleshooting.
- How I solved it: Checked the routes, controllers, and database relationships.
- Decision I made and why: Organized session and player features into separate route files.
- Changes to my design set: Updated the gameplay API design.
- What I would explain to a classmate: Sessions allow players to join and participate in the same game.

## M4 · Automated tests and server preparation
- Dates worked: To be completed
- Goal: Check the API using automated tests.
- What I built: Added unit and API tests using Jest and Supertest.
- Evidence: Add your commit or pull request.
- Problem I hit: Some tests failed because of missing or incorrect data.
- How I solved it: Reviewed the test results and corrected the related code.
- Decision I made and why: Used automated tests to find errors before deployment.
- Changes to my design set: Added test coverage for important API features.
- What I would explain to a classmate: Automated tests help developers check whether their code works as expected.

## M5 · API documentation and deployment
- Dates worked: To be completed
- Goal: Prepare clear API documentation and deployment requirements.
- What I built: Created the OpenAPI documentation, Swagger UI setup, data dictionary, and API reference.
- Evidence: Add your commit or pull request.
- Problem I hit: The documentation and API paths needed to match the actual routes.
- How I solved it: Checked the route files and tested the Swagger documentation.
- Decision I made and why: Used OpenAPI and Swagger UI so developers can understand and test the API more easily.
- Changes to my design set: Updated the API documentation.
- What I would explain to a classmate: API documentation explains the available endpoints and how to use them.

## M6 · The SE1 portfolio and the release
- Dates worked: To be completed
- Goal: Prepare the project portfolio and release requirements.
- What I built: Prepared the project documentation and reviewed the required release files.
- Evidence: Add your commit or pull request.
- Problem I hit: Some documentation and project requirements were incomplete.
- How I solved it: Reviewed the project checklist and completed the missing items.
- Decision I made and why: Organized the project files so they are easier to review and maintain.
- Changes to my design set: Updated the project documentation and diagrams.
- What I would explain to a classmate: A project portfolio shows the development process and the work completed.

## M7 · The Test Report
- Dates worked: To be completed
- Goal: Prepare the final test report for Tower Conquest.
- What I built: Reviewed the automated test results and documented the API testing process.
- Evidence: Add your commit or pull request.
- Problem I hit: Some tests and API requests still needed checking.
- How I solved it: Reviewed failed tests and checked the related endpoints.
- Decision I made and why: Used test results as evidence of the API's current condition.
- Changes to my design set: Updated the test report based on the final results.
- What I would explain to a classmate: A test report helps show which parts of an application work and which parts need improvement.