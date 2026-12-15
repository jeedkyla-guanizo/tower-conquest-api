# Development journey: Tower Conquest API

Student: Jeed Kyla Guanizo · Section: 3-2 · Group: 10

One entry per milestone, written the week you did it. Newest at the bottom.

## M1 · Accounts, passwords and tokens
- Dates worked: Nov 30 - Dec 01 2026 · Time spent: 9 hours
- Goal: Prepare the Tower Conquest API for secure user authentication using passwords and JWT.
- What I built: Installed the required packages, prepared the Weeks 12–18 project kit, configured JWT environment variables, and prepared the user model and repository for password-based login.
- Evidence: No pull request yet · Commit: 15700db
- Problem I hit: npm audit reported dependency vulnerabilities after installing the packages.
- How I solved it: I checked the warnings and avoided using npm audit fix --force because it could cause compatibility problems.
- Decision I made and why: I stored the JWT secret in .env and added .env to .gitignore to protect sensitive information. The trade-off is that the secret must be configured separately in each environment.
- Changes to my design set: None so far.
- What I would explain to a classmate: Password hashing protects user passwords, while JWT helps verify a user's identity when accessing protected API routes.

## M2 · The Question Bank

- Dates worked: December 07, 2026 · Time spent: 6 hours
- Goal: Build a complete Question Bank feature for Tower Conquest, including question management, validation, pagination, searching, and cover image uploads.
- What I built:
  - Created Question and Choice models and database migrations.
  - Added relationships between QuestionSet, Question, and Choice.
  - Implemented GET, POST, PATCH, and DELETE endpoints for questions.
  - Added pagination, sorting, and searching for Question Sets.
  - Implemented owner-only access and validation requiring exactly one correct choice.
  - Added freeze protection for Question Sets already used in a game.
  - Used database transactions when creating and updating questions and choices.
  - Added eager loading using `?include=questions`.
  - Implemented cover image uploads supporting PNG and JPEG files up to 1 MB.
  - Added sample questions and choices through database seeders.
  - Updated the Postman collection with Question Bank tests.

- Evidence:
  - Pull Request #4: https://github.com/jeedkyla-guanizo/tower-conquest-api/pull/4
  - Commit: `f30950f`
  - Postman collection: 72 requests, 17 tests, 0 failed.
  - GitHub Actions check passed and Pull Request #4 was successfully merged into main.

- Problem I hit:
  - The API initially failed to start because the question controller contained incorrect route code. The automatic check also reported that the new questions and choices tables had no seed records.

- How I solved it:
  - Corrected the question controller and its exports.
  - Created a new seeder for questions and choices.
  - Verified the implementation using Postman and ran `npm run check` again.

- Decision I made and why:
  - Required exactly one correct choice for every question to maintain reliable answer validation.
  - Froze Question Sets already used by a game to prevent changes to existing game content.
  - Limited cover images to PNG and JPEG with a maximum size of 1 MB for safer uploads.
  - Used server-generated filenames to avoid depending on filenames supplied by users.
  - Used database transactions to prevent incomplete question and choice records.

- Changes to my design set:
  - Added `questions` and `choices` tables.
  - Added a nullable `picture` column to `question_sets`.
  - Added nested question CRUD endpoints and a cover upload endpoint.
  - The data dictionary still needs to be updated to document the new questions and choices tables.

- What I would explain to a classmate:
  - Database transactions make sure that creating a question and its choices succeeds together. When an operation fails, the transaction can roll back to prevent incomplete data.


## M3 · Gameplay
- Dates worked: December 07 - 08 2026
- Goal: Build a complete gameplay flow for Tower Conquest.
- What I built: Implemented game session creation, player joining, starting games, question progression, answer submission, score calculation, leaderboard, and game results.
- Evidence: Commit `76d575c` — feat(gameplay): implement complete game flow. Merged pull request into main.
- Problem I hit: Some gameplay requests needed stricter validation, especially duplicate answers and skipping questions.
- How I solved it: Added server-side validation and error handling for duplicate answers, invalid question progression, and completed games.
- Decision I made and why: The server controls question progression and score calculation to keep gameplay consistent and prevent clients from changing scores.
- Changes to my design set: Added gameplay fields, answer records, answer endpoints, leaderboard endpoints, and results handling.
- What I would explain to a classmate: The server manages the game flow, validates player answers, calculates scores, and determines leaderboard rankings.

## M4 · Automated tests and server preparation

- Dates worked: Dec. 08, 2026
- Goal: Check the API using automated tests.
- What I built: Added unit and API tests using Jest and Supertest.
- Evidence: Commit `550a5cb` — `test: add automated unit and API tests`; Pull Request #7 — successfully merged into `main`.
- Problem I hit: Some tests failed because of missing or incorrect data.
- How I solved it: Reviewed the test results and corrected the related code.
- Decision I made and why: Used automated tests to find errors before deployment.
- Changes to my design set: Added test coverage for important API features.
- What I would explain to a classmate: Automated tests help developers check whether their code works as expected.

## M5 · API documentation and deployment

- Dates worked: December 14, 2026
- Goal: Prepare clear API documentation and deploy the Tower Conquest API to Render.
- What I built: Configured the live API deployment on Render, added the live API and Swagger documentation links to the README, and added a Deploying to Render section.
- Evidence: Commit `d3ab45a` — `docs: add Render deployment information`; Pull Request for `feature/deploy` — merged into `main`.
- Problem I hit: The API documentation and deployment information needed to be checked against the actual live API.
- How I solved it: Tested the deployed API using Postman, checked the live health endpoint and Swagger UI, and ran `npm run check`. The M and N checks passed.
- Decision I made and why: Used Render for deployment and OpenAPI with Swagger UI so the API can be accessed, understood, and tested.
- Changes to my design set: Updated the README with the live API URL, API documentation link, check badge, and Render deployment instructions.
- What I would explain to a classmate: Deploying an API makes it accessible online, while Swagger UI helps developers understand and test its endpoints.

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