# NestJS Assignment 2 — `nestjs-fundamentals`

A NestJS application demonstrating core fundamentals: **Modules**, **Controllers**, **Services**, **DTOs**, **Query Parameters**, and global **Validation Pipes** (`class-validator` + `class-transformer`).

## Links

- **GitHub Repository**: https://github.com/neel281998/nestjs-fundamentals
- **Live Deploy URL (Vercel)**: https://nestjs-fundamentals-seven.vercel.app

## Project Structure

```text
.
├── README.md
├── package.json
├── nest-cli.json
├── screenshots/
│   ├── screenshot-1-get-users.png            # GET /users
│   ├── screenshot-2-post-users-validation.png # POST /users (201 & 400 validation)
│   └── screenshot-3-get-users-admin.png      # GET /users?role=admin
├── src/
│   ├── main.ts                               # Global ValidationPipe + Vercel serverless handler
│   ├── app.module.ts
│   ├── app.controller.ts
│   ├── app.controller.spec.ts
│   ├── app.service.ts
│   └── users/
│       ├── users.module.ts
│       ├── users.controller.ts
│       ├── users.controller.spec.ts
│       ├── users.service.ts
│       ├── users.service.spec.ts
│       ├── dto/
│       │   └── create-user.dto.ts
│       └── interfaces/
│           └── user.interface.ts
└── test/
    └── app.e2e-spec.ts
```

## API Endpoints

| Method | Route                | Description                                           |
| ------ | -------------------- | ----------------------------------------------------- |
| `GET`  | `/`                  | Default health/greeting route (`Hello World!`)        |
| `GET`  | `/users`             | Returns all users                                     |
| `GET`  | `/users?role=admin`  | Filters users by `role` query parameter (case-insensitive) |
| `POST` | `/users`             | Creates a new user (validated via `CreateUserDto`)    |

## DTO Validation Rules (`CreateUserDto`)

Configured with a global `ValidationPipe` (`whitelist: true`, `forbidNonWhitelisted: true`, `transform: true`):

| Field   | Validators                                                                 |
| ------- | -------------------------------------------------------------------------- |
| `name`  | `@IsString()`, `@IsNotEmpty()`, `@MinLength(2)`                            |
| `email` | `@IsEmail()`, `@IsNotEmpty()`                                              |
| `role`  | `@IsEnum(UserRole)` (`admin`, `user`, or `moderator`)                      |

*(Note: Storage is in-memory for assignment purposes, so newly created users persist within a running instance.)*

## Deliverables (Screenshots)

### 1. `GET /users`
![GET /users](screenshots/screenshot-1-get-users.png)

### 2. `POST /users` — Success (`201 Created`) & Validation Failure (`400 Bad Request`)
![POST /users validation](screenshots/screenshot-2-post-users-validation.png)

### 3. `GET /users?role=admin`
![GET /users?role=admin](screenshots/screenshot-3-get-users-admin.png)

## Local Development & Commands

```bash
npm install          # Install dependencies
npm run start:dev    # Run dev server with hot reload on http://localhost:3000
npm run format       # Format code with Prettier
npm run lint         # Lint with oxlint --type-aware
npm test             # Run unit tests (Vitest)
npm run build        # Build production bundle
```
