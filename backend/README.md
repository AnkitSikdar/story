# Story API - Backend

A RESTful API built with **NestJS** and **PostgreSQL** for managing stories and their chapters.

## Tech Stack

- **NestJS** - Progressive Node.js framework
- **TypeORM** - ORM for TypeScript/JavaScript
- **PostgreSQL** - Relational database
- **Swagger/OpenAPI** - Auto-generated API documentation
- **class-validator** - Request validation

## Project Structure

```
backend/
├── src/
│   ├── chapters/           # Chapters module
│   │   ├── dto/            # Data transfer objects
│   │   ├── entities/       # TypeORM entities
│   │   ├── chapters.controller.ts
│   │   ├── chapters.module.ts
│   │   ├── chapters.service.ts
│   │   └── chapters.service.spec.ts
│   ├── stories/            # Stories module
│   │   ├── dto/
│   │   ├── entities/
│   │   ├── stories.controller.ts
│   │   ├── stories.module.ts
│   │   ├── stories.service.ts
│   │   └── stories.service.spec.ts
│   ├── app.module.ts       # Root module
│   ├── app.controller.ts   # Health check
│   ├── app.service.ts
│   ├── main.ts             # Entry point
│   └── seed.ts             # Database seed script
├── .env.example            # Environment variable template
└── package.json
```

## Getting Started

### Prerequisites

- Node.js >= 18
- PostgreSQL running locally (or via Docker)

### Setup

1. Install dependencies:

```bash
cd backend
npm install
```

2. Create a `.env` file from the template:

```bash
cp .env.example .env
```

3. Update `.env` with your PostgreSQL credentials.

4. Create the database:

```sql
CREATE DATABASE story_db;
```

5. Start the application:

```bash
# Development
npm run start:dev

# Production
npm run build
npm run start:prod
```

6. (Optional) Seed the database with existing chapter files:

```bash
npx ts-node -r tsconfig-paths/register src/seed.ts
```

### API Documentation

Once the app is running, visit:

- **Swagger UI**: [http://localhost:3000/api/docs](http://localhost:3000/api/docs)

## API Endpoints

### Health

| Method | Endpoint       | Description    |
|--------|----------------|----------------|
| GET    | `/api/health`  | Health check   |

### Stories

| Method | Endpoint           | Description         |
|--------|--------------------|---------------------|
| POST   | `/api/stories`     | Create a story      |
| GET    | `/api/stories`     | Get all stories     |
| GET    | `/api/stories/:id` | Get a story by ID   |
| PATCH  | `/api/stories/:id` | Update a story      |
| DELETE | `/api/stories/:id` | Delete a story      |

### Chapters

| Method | Endpoint                        | Description                    |
|--------|---------------------------------|--------------------------------|
| POST   | `/api/chapters`                 | Create a chapter               |
| GET    | `/api/chapters`                 | Get all chapters               |
| GET    | `/api/chapters?storyId=<uuid>`  | Get chapters by story          |
| GET    | `/api/chapters/:id`             | Get a chapter by ID            |
| PATCH  | `/api/chapters/:id`             | Update a chapter               |
| DELETE | `/api/chapters/:id`             | Delete a chapter               |

## Running Tests

```bash
# Unit tests
npm run test

# Test coverage
npm run test:cov

# E2E tests
npm run test:e2e
```
