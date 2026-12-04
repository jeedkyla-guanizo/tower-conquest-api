# Development journey: Tower Conquest API

Student: Jeed Kyla Guanizo · Section: 3-2 · Group: 10

One entry per milestone, written the week you did it. Newest at the bottom.

## M1 · Accounts, passwords and tokens
- Dates worked: e.g. Nov 4 to Nov 7, 2026 · Time spent: 4 hours
- Goal:  Prepare the Tower Conquest API for secure user authentication using passwords and JWT.
- What I built: Installed the required packages, prepared the Weeks 12–18 project kit, configured JWT environment variables, and prepared the user model and repository for password-based login.
- Evidence: No pull request yet · Commit: 15700db
- Problem I hit: npm audit reported dependency vulnerabilities after installing the packages.
- How I solved it: I checked the warnings and avoided using npm audit fix --force because it could cause compatibility problems.
- Decision I made and why:  I stored the JWT secret in .env and added .env to .gitignore to protect sensitive information. The trade-off is that the secret must be configured separately in each environment.
- Changes to my design set: None so far.
- What I would explain to a classmate: Password hashing protects user passwords, while JWT helps verify a user's identity when accessing protected API routes.

## M2 · The question bank

## M3 · Gameplay

## M4 · Automated tests and server preparation

## M5 · API documentation and deployment

## M6 · The SE1 portfolio and the release

## M7 · The Test Report
