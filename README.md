# Agentic AI Automation Platform

A Phase 1 scaffold for an Agentic AI Automation Platform — a full-stack example that demonstrates user auth, workflow generation and orchestration, integration connectors (Gmail, Google Sheets, etc.), and an execution timeline for automated agent workflows.

Project goals
- Provide a small, extensible platform to author and run automated workflows (prompts → nodes → actions).
- Demonstrate real OAuth integrations (Gmail, Google Sheets) and secure token storage.
- Persist executions and timelines so runs can be inspected and debugged.

Key features
- Next.js frontend with pages for login, integrations, workflows, and executions.
- Express + MongoDB backend with JWT auth and Mongoose models for users, workflows, integrations, and executions.
- Prompt-to-workflow generator and a simple workflow runner (orchestrator + execution agent).
- Real Gmail sending and Google Sheets append support via Google OAuth (tokens encrypted at rest).

Tech stack
- Frontend: Next.js (Pages router), React 18, Zustand (minimal auth store), Axios
- Backend: Node.js, Express, Mongoose (MongoDB)
- Auth: JWT (server-side), bcryptjs for password hashing
- Integrations: Google OAuth (Gmail + Sheets), token encryption using AES-GCM helper
- Dev / tooling: nodemon, dotenv, morgan, helmet, compression

Repository layout

- `server/` — Express API and agents
	- `src/controllers` — route handlers
	- `src/services` — business logic (workflows, integrations, execution)
	- `src/agents` — orchestrator, executionAgent, planner, validators
	- `src/models` — Mongoose schemas (User, Workflow, Integration, Execution, ExecutionLog)
	- `src/config` — env loader and config helpers
- `client/` — Next.js frontend app
	- `src/pages` — app pages (/, /login, /workflows, /integrations, /executions)
	- `src/lib` — shared client helpers (api, auth)

Environment files

- Backend env: `server/.env` (create from `.env.example` if present)
- Frontend env: `client/.env.local` for Next.js runtime vars

Important backend environment variables (examples)

```
# server/.env
PORT=4000
CLIENT_URL=http://localhost:3000
MONGO_URI=mongodb://localhost:27017/agentic
REDIS_URL=redis://localhost:6379
JWT_SECRET=change_this_to_a_strong_secret
CREDENTIAL_ENCRYPTION_KEY=32_byte_base64_or_hex_key
OPENROUTER_API_KEY=
GEMINI_API_KEY=
# Google / Gmail (used for OAuth flows)
GMAIL_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GMAIL_CLIENT_SECRET=your-google-client-secret
GOOGLE_SHEETS_CLIENT_ID=your-google-client-id.apps.googleusercontent.com
GOOGLE_SHEETS_CLIENT_SECRET=your-google-client-secret
GOOGLE_OAUTH_REDIRECT_URI=http://localhost:4000/api/integrations/oauth/callback
# Optional defaults used by sheets actions
GOOGLE_SHEETS_SPREADSHEET_ID=
GOOGLE_SHEETS_RANGE=Sheet1!A1
```

Important frontend environment variables

```
# client/.env.local
NEXT_PUBLIC_API_BASE=http://localhost:4000/api
NEXT_PUBLIC_APP_NAME=Agentic AI
NEXT_PUBLIC_ENABLE_SOCKET=false
```

Quickstart

1. Install dependencies and start the server

```powershell
cd server
npm install
# create server/.env with values above
npm run dev
```

2. Install dependencies and start the client

```powershell
cd client
npm install
# create client/.env.local with values above
npm run dev
```

Connecting Google integrations
- Visit the `Integrations` page in the app (client) and click `Connect` for Gmail or Google Sheets. The backend must have the corresponding client ID/secret in `server/.env` and a valid `GOOGLE_OAUTH_REDIRECT_URI`.

Running a workflow
- Use the workflow builder to generate a workflow from a prompt, save it, and use the `Run` action on a saved workflow. Executions are persisted and the UI shows a timeline of events.

Project structure (short)

- `server/` backend application (API + agents + persistence)
- `client/` Next.js frontend (UI and API client)
- `spec.md` project specification and notes

Testing notes
- Ensure `MONGO_URI` points to a running MongoDB instance (local or Atlas).
- For Gmail/Sheets integration, create Google OAuth credentials in Google Cloud Console and set the redirect URI to the backend callback route.
- Use the workflow builder to test Gmail-only, Sheets-only, and combined flows (prompt that mentions both email and sheet append).

Contact / Next steps
- This scaffold is a starting point. Next improvements typically include a richer visual workflow editor, additional providers (Slack, Discord), and real-time execution updates via WebSockets.

---

If you want, I can also add a `server/.env.example` and `client/.env.example` file with the variables above.
