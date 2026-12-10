# Bugs — Incident & Bug Tracker

A MERN application for reporting, assigning, tracking, and discussing software incidents.

## Features
- JWT registration and login with hashed passwords.
- Roles: `reporter` and `assignee`. New accounts default to reporter.
- Assignee registration requires the `ASSIGNEE_INVITE_CODE` configured by the project owner.
- Create, view, assign, update, and delete incidents (reporters can delete their own; assignees can manage assigned incidents).
- Workflow: `open` → `in_progress` → `resolved`.
- Severity: `low`, `medium`, `high`, `critical`.
- Search and filter incidents by status and severity.
- Per-incident comments thread.
- Responsive React dashboard and incident detail view.

## Stack
React + Vite, Node.js, Express, MongoDB + Mongoose, JWT, bcryptjs.

## Project structure
```text
bugs/
├── client/                 # React frontend
├── server/                 # Express API
├── .gitignore
└── README.md
```

## Requirements
- Node.js 20.19+ or 22.12+ recommended (Vite 8 requirement).
- MongoDB Atlas database or local MongoDB.
- npm.

## Setup

### 1. Backend
```bash
cd server
npm install
```
Create `server/.env` from `server/.env.example`:
```env
PORT=5000
MONGO_URI=mongodb+srv://<username>:<password>@<cluster-host>/bugs?retryWrites=true&w=majority
JWT_SECRET=replace_with_a_long_random_secret
ASSIGNEE_INVITE_CODE=choose_a_private_invite_code
CLIENT_ORIGIN=http://localhost:5173
```
Do not commit `.env`. URL-encode special characters in the MongoDB password.

Start API:
```bash
npm run dev
```
API health check: http://localhost:5000/api/health

### 2. Frontend
Open a second terminal:
```bash
cd client
npm install
```
Create `client/.env` from `client/.env.example`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start frontend:
```bash
npm run dev
```
Open the URL printed by Vite (usually http://localhost:5173).

## First use
1. Register a normal account as a reporter.
2. To create an assignee account, register with the same `ASSIGNEE_INVITE_CODE` value in the “Assignee invite code” field. Keep that code private and do not publish it in the repository.
3. Log in, create an incident, assign it to an assignee, add comments, and move it through the workflow.

## API overview
| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Health check |
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Current user |
| GET | `/api/users/assignees` | List assignable users |
| GET | `/api/incidents` | List/filter incidents |
| POST | `/api/incidents` | Create incident |
| GET | `/api/incidents/:id` | Incident details |
| PATCH | `/api/incidents/:id` | Update status/severity/assignee |
| DELETE | `/api/incidents/:id` | Delete permitted incident |
| GET | `/api/incidents/:id/comments` | List comments |
| POST | `/api/incidents/:id/comments` | Add comment |

Filters: `status`, `severity`, and `search` query parameters.

## Testing checklist
- [ ] Register reporter and sign in.
- [ ] Register assignee using the invite code.
- [ ] Create an incident as reporter.
- [ ] Filter incidents by severity and status.
- [ ] Assign an incident to an assignee.
- [ ] Add comments and verify they persist after refresh.
- [ ] Update status through `open`, `in_progress`, `resolved`.
- [ ] Verify a user cannot modify incidents they are not permitted to manage.
- [ ] Try invalid login, missing fields, invalid IDs, and invalid status values.

## Known limitations
- This assessment build uses invite-code-based assignee registration rather than a full admin console.
- No email notifications, file attachments, audit log, pagination, or password-reset flow.
- JWT is stored in browser local storage for this demo; production deployments should consider secure, httpOnly cookie sessions and additional security controls.

## Code0 AI development experience
The assessment requires actual use of the Code0 VS Code extension. Do not claim activities that were not performed. During development, use Code0 and complete this log with truthful details:
1. **Component development:** Ask Code0 to explain/refactor a UI component. Record the file, suggestion, what you checked, and outcome.
2. **API development:** Ask Code0 to review an endpoint or validation. Independently test success and error responses.
3. **Database integration:** Ask Code0 to explain a Mongoose schema or query. Verify stored documents in Atlas.
4. **Debugging:** Ask Code0 to diagnose a real error. Record the root cause and how you confirmed the fix.
5. **Testing/refactoring:** Ask Code0 to suggest edge cases or improve readability. Run the tests manually and record results.

Include screenshots or notes from your real Code0 sessions before submission.

## Deployment notes
Deploy the API to a Node hosting provider and set its environment variables. Deploy the client as a static Vite app and set `VITE_API_URL` to the deployed API URL ending in `/api`. Set `CLIENT_ORIGIN` to the deployed frontend origin. Configure MongoDB Atlas Network Access for the hosting provider according to its current guidance.
Frontend deployment setup with Vercel
