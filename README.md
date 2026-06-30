# Spring Boot Task Manager

A complete fullstack Task & Project Manager application built with Spring Boot and React.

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

## Tech Stack

| Layer    | Technology |
|----------|------------|
| Backend  | Java 17, Spring Boot 3, Spring Security, Spring Data JPA |
| Auth     | JWT (JSON Web Tokens), BCrypt password hashing |
| Database | H2 (file-based, easily swappable for PostgreSQL/MySQL) |
| Frontend | React 18, Vite, React Router, Axios |
| Build Tools | Maven (backend), npm (frontend) |

## Project Structure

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

## Getting Started

### Prerequisites

- Java 17+
- Maven (or your IDE's built-in Maven support)
- Node.js 18+

### Running the Backend

```bash
cd backend
mvn spring-boot:run
```

The API starts on **http://localhost:8080**. It uses a local file-based H2 database (`./data/taskmanager.mv.db`) — no external DB setup needed. H2 console available at `/h2-console` (JDBC URL: `jdbc:h2:file:./data/taskmanager`).

### Running the Frontend

```bash
cd frontend
npm install
npm run dev
```

Opens on **http://localhost:5173** and talks to the backend at `http://localhost:8080/api`.

## API Reference

| Method | Endpoint                                   | Auth required | Description              |
|--------|---------------------------------------------|----------------|---------------------------|
| POST   | `/api/auth/register`                        | No             | Create account, returns JWT |
| POST   | `/api/auth/login`                            | No             | Login, returns JWT        |
| GET    | `/api/projects`                              | Yes            | List your projects        |
| POST   | `/api/projects`                              | Yes            | Create a project           |
| PUT    | `/api/projects/{id}`                         | Yes            | Update a project           |
| DELETE | `/api/projects/{id}`                         | Yes            | Delete a project           |
| GET    | `/api/projects/{projectId}/tasks`            | Yes            | List tasks in a project    |
| POST   | `/api/projects/{projectId}/tasks`            | Yes            | Create a task               |
| PUT    | `/api/projects/{projectId}/tasks/{taskId}`   | Yes            | Update a task               |
| DELETE | `/api/projects/{projectId}/tasks/{taskId}`   | Yes            | Delete a task               |

Send the JWT as `Authorization: Bearer <token>` on protected routes.

## Roadmap

- [ ] Role-based access control (Admin vs. User)
- [ ] Refresh tokens (currently a single 24h access token)
- [ ] Pagination on project/task list endpoints
- [ ] Unit and integration tests
- [ ] Swap H2 for PostgreSQL/MySQL for production use
- [ ] Move secrets to environment variables
- [ ] Dockerize backend and frontend

## License

This project is open for personal and educational use.
