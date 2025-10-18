AI Automation + Playwright — Full Scaffold

What this repo provides
- React + Vite frontend: simple UI to send prompts to the AI.
- Node + Express backend: secure proxy to OpenAI (keeps API key server-side).
- Playwright E2E automation framework:
  - Page Object Model (POM)
  - Fixtures and parallel runs
  - HTML and JUnit reporters
  - Example tests
- CI via GitHub Actions that runs tests and optionally builds/pushes Docker images.
- Dockerfiles + docker-compose for local deployment.
- .env.example and instructions.

Quick start (local)
1. Copy .env.example -> .env and set OPENAI_API_KEY
2. Install all packages:
   npm run install:all
3. Start dev servers:
   cd backend && npm run dev
   cd frontend && npm run dev
4. Visit: http://localhost:3000

Run Playwright tests (local)
1. npx playwright install --with-deps
2. npx playwright test

Run via Docker Compose
1. docker-compose up --build
2. Visit http://localhost:3000

CI / GitHub
- Add OPENAI_API_KEY in repo Settings -> Secrets (used by CI).
- The workflow runs Playwright tests and builds images (if DockerHub secrets configured).

License: MIT
