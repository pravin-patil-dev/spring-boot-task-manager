# Task Manager — Fullstack Java Project
This is a test change for practicing pull requests.
A complete fullstack Task & Project Manager built for practicing fullstack Java development (and great as a sandbox project to open in **Google Antigravity** / any agentic IDE).

- **Backend**: Java 17, Spring Boot 3, Spring Security + JWT, Spring Data JPA, H2 (file-based) database
- **Frontend**: React 18 (Vite), React Router, Axios

## Features

- User registration & login with JWT authentication (BCrypt password hashing)
- Each user only sees/manages their own projects (ownership enforced server-side)
- CRUD for Projects
- CRUD for Tasks nested under a Project (title, description, status, due date)
- Quick status changes (TODO / IN_PROGRESS / DONE) from the task list
- Global exception handling with consistent JSON error responses
- CORS configured for local React dev server

## Project structure

```
taskmanager/
├── backend/                 # Spring Boot REST API
│   └── src/main/java/com/taskmanager/
│       ├── config/          # Security config, UserDetailsService
│       ├── controller/      # REST controllers
│       ├── dto/             # Request/response DTOs
│       ├── entity/          # JPA entities (User, Project, Task)
│       ├── exception/       # Custom exceptions + global handler
│       ├── repository/      # Spring Data JPA repositories
│       ├── security/        # JWT filter & service
│       └── service/         # Business logic
└── frontend/                 # React SPA
    └── src/
        ├── api/              # Axios clients
        ├── components/       # Navbar, ProtectedRoute
        ├── context/          # AuthContext (JWT in localStorage)
        └── pages/            # Login, Register, Dashboard, ProjectDetail
```

## Running the backend

Requires Java 17+ and Maven (or use your IDE's built-in Maven support).

```bash
cd backend
mvn spring-boot:run
```

The API starts on **http://localhost:8080**. It uses a local file-based H2 database (`./data/taskmanager.mv.db`) — no external DB setup needed. H2 console available at `/h2-console` (JDBC URL: `jdbc:h2:file:./data/taskmanager`).

### Key endpoints

| Method | Endpoint                                   | Auth required | Description           |
|--------|---------------------------------------------|----------------|------------------------|
| POST   | `/api/auth/register`                        | No             | Create account, returns JWT |
| POST   | `/api/auth/login`                            | No             | Login, returns JWT     |
| GET    | `/api/projects`                              | Yes            | List your projects     |
| POST   | `/api/projects`                              | Yes            | Create a project        |
| PUT    | `/api/projects/{id}`                         | Yes            | Update a project        |
| DELETE | `/api/projects/{id}`                         | Yes            | Delete a project        |
| GET    | `/api/projects/{projectId}/tasks`            | Yes            | List tasks in a project |
| POST   | `/api/projects/{projectId}/tasks`            | Yes            | Create a task            |
| PUT    | `/api/projects/{projectId}/tasks/{taskId}`   | Yes            | Update a task            |
| DELETE | `/api/projects/{projectId}/tasks/{taskId}`   | Yes            | Delete a task            |

Send the JWT as `Authorization: Bearer <token>` on protected routes.

## Running the frontend

Requires Node.js 18+.

```bash
cd frontend
npm install
npm run dev
```

Opens on **http://localhost:5173** and talks to the backend at `http://localhost:8080/api`.

## Trying it with Google Antigravity

This project is a good sandbox to practice with Antigravity's agent workflows:

1. Open the `taskmanager/` folder as a workspace in Antigravity (or the Antigravity IDE).
2. Try agent tasks like: *"Add a comments feature to tasks"*, *"Add pagination to the project list"*, *"Write unit tests for TaskService"*, or *"Add a dark mode toggle to the frontend"*.
3. Use the Browser Agent to point at `http://localhost:5173`, log in, and have it verify a new feature end-to-end (it'll record a walkthrough you can review).
4. Use Manager View / Mission Control to run a couple of these tasks in parallel across different files (e.g. one agent on the backend tests, another on a frontend feature) since the codebase is cleanly layered (controller → service → repository) to avoid merge conflicts.

## Notes / things to harden for production

- Move the JWT secret (`app.jwt.secret`) to an environment variable.
- Swap H2 for PostgreSQL/MySQL (`spring.datasource.*` in `application.properties`).
- Add refresh tokens (currently a single 24h access token).
- Add pagination on project/task list endpoints once data grows.
- Add a `.env` for the frontend's API base URL instead of hardcoding `localhost:8080`.
