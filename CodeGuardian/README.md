# CodeGuardian — Smart Code Review & Bug Detection Platform

A MERN-stack portfolio project for reviewing JavaScript code safely, identifying common issues, and saving review history.

## Features
- JWT registration and login
- Submit JavaScript code for static analysis (the submitted code is **never executed**)
- ESLint-powered diagnostics: undefined variables, unused variables, `var`, loose equality, `eval`, `debugger`, and more
- Additional security-pattern checks for `innerHTML`, hard-coded secret-like values, and `console.log`
- Code metrics: lines, characters, functions, and repeated non-empty lines
- Severity summary and actionable suggestions
- MongoDB-backed review history and review detail pages
- Responsive React dashboard

## Requirements
- Node.js 20.19+ recommended
- npm
- MongoDB local instance or MongoDB Atlas connection string

## Setup (Windows PowerShell / CMD)
1. Extract the ZIP.
2. Open a terminal in the extracted `CodeGuardian` folder.
3. Install root dependencies:
   ```bash
   npm install
   ```
4. Create the backend environment file:
   - Copy `server/.env.example` to `server/.env`
   - Set `MONGO_URI` to your MongoDB connection string
   - Change `JWT_SECRET` to a long random value
5. Start the backend and frontend together:
   ```bash
   npm run dev
   ```
6. Open `http://localhost:5173`.

The API runs at `http://localhost:5000`. Health check: `http://localhost:5000/api/health`.

## Run separately
```bash
npm run server
npm run client
```

## Demo workflow
1. Register an account.
2. Paste JavaScript code in the editor.
3. Choose JavaScript and click **Analyze code**.
4. Review the issue list, quality score, metrics and suggestions.
5. Open History to revisit previous reports.

## API overview
| Method | Endpoint | Auth | Purpose |
|---|---|---:|---|
| GET | `/api/health` | No | API status |
| POST | `/api/auth/register` | No | Create account |
| POST | `/api/auth/login` | No | Sign in |
| GET | `/api/auth/me` | Yes | Current user |
| POST | `/api/reviews` | Yes | Analyze and save code |
| GET | `/api/reviews` | Yes | List own reviews |
| GET | `/api/reviews/:id` | Yes | Get own review |
| DELETE | `/api/reviews/:id` | Yes | Delete own review |

## Project structure
```text
CodeGuardian/
├── client/                 # React + Vite frontend
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── api.js
│       ├── App.jsx
│       └── styles.css
├── server/                 # Express + MongoDB backend
│   └── src/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── utils/
│       └── index.js
├── package.json
└── README.md
```

## Testing
- Backend analyzer tests:
  ```bash
  npm test
  ```
- Check the API health endpoint.
- Test registration, login, analyze, history, detail and delete workflows from the UI.
- You can also call the endpoints using Postman with `Authorization: Bearer <token>`.

## Important limitations
- The first version analyzes JavaScript only. Other languages are intentionally rejected rather than analyzed inaccurately.
- Static analysis can identify patterns, not prove that a program is bug-free.
- Security-pattern checks are heuristic and may produce false positives or miss issues.
- The quality score is a simple project metric, not an industry-standard measurement.
- Do not paste confidential, proprietary or personal data into a demo instance.
- For production use, add rate limiting, stronger account verification, audit logging, deployment secrets management and a more comprehensive test suite.

## Assessment presentation tips
Explain the architecture, demonstrate the complete user workflow, show one code sample with intentional issues, discuss how the analyzer avoids executing untrusted code, and be transparent about the limitations above.
