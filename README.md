# Lettergram — Backend

REST API for the Lettergram application. Handles user authentication and letter management.

> 🚧 Active development — authentication and letter CRUD endpoints are fully operational.

## Tech Stack

| Category | Technology |
|---|---|
| Language | TypeScript |
| Runtime | Node.js |
| Framework | Express |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| Validation | Joi |
| Testing | Jest + Supertest + mongodb-memory-server |
| Linting | ESLint |
| Git hooks | Husky |
| CI/CD | GitHub Actions |
| Code quality | SonarQube |

## Getting Started

### Prerequisites

- Node >= 18
- npm >= 8

### Installation
```bash
git clone https://github.com/rodo08/lettergram-back
cd lettergram-back
npm install
```

### Environment variables

Copy `.env.example` and fill in your values:
```bash
cp .env.example .env
```

### Development
```bash
npm run start:dev
```

### Run tests
```bash
npm test                  # run tests
npm run test:dev          # watch mode
npm run test:coverage     # with coverage report
```

## API Endpoints

### Users

| Method | Endpoint | Description |
|---|---|---|
| POST | /users/login | Authenticate user and return access token |
| POST | /users/register | Register a new user |

### Letters

| Method | Endpoint | Description |
|---|---|---|
| GET | /letters/letter/:letterId | Get a single letter by ID |
| GET | /letters/list | Get all letters for the authenticated user |
| DELETE | /letters/delete/:idLetter | Delete a letter by ID |
| POST | /letters/create | Create a new letter |

> Authentication required: all `/letters` endpoints expect a Bearer token in the `Authorization` header.

## Project Structure
```
src/
├── database/         # MongoDB connection
├── models/           # Mongoose schemas
├── server/
│   ├── controllers/  # Request handlers
│   ├── middlewares/  # Auth and error handling
│   ├── routers/      # Route definitions
│   └── types/        # Shared TypeScript types
```

## Related

- [Lettergram Frontend](https://github.com/rodo08/lettergram-front)
