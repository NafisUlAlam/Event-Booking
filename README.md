# Event Management API

A RESTful Event Management API built with **Node.js, Express.js 5, TypeScript, and PostgreSQL**. It provides authentication, role-based authorization, event management, and ticket booking functionality.

## Live Deployment

- **Live API:** `https://eventhive-sooty.vercel.app/`
- **Interview Video:** `https://drive.google.com/file/d/13c10ZRgc18R09aoeUmFxTgw2Q8suLGR3/view?usp=sharing`, `https://drive.google.com/file/d/1ydehTsXm5v4cu0u59Sxo-QutJeoc9Z-U/view?usp=sharing`

## Features

- User registration and login with JWT authentication
- Role-based access control (`organizer` and `attendee`)
- Event creation and management
- Event listing and details
- Ticket booking and cancellation
- PostgreSQL database integration
- Centralized error handling
- SQL injection protection using parameterized queries
- Database connection pooling

## Technologies Used

- Node.js
- Express.js 5
- TypeScript
- PostgreSQL
- node-postgres (`pg`)
- JSON Web Token (`jsonwebtoken`)
- bcrypt / password hashing library

## Project Structure

```text
src/
├── config/
│   └── index.ts
├── middleware/
│   ├── authMiddleware.ts
│   └── globalErrorHandler.ts
├── modules/
│   ├── auth/
│   │   ├── auth.route.ts
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── auth.repository.ts
│   ├── event/
│   │   ├── event.route.ts
│   │   ├── event.controller.ts
│   │   ├── event.service.ts
│   │   ├── event.repository.ts
│   │   └── event.interface.ts
│   └── booking/
│       ├── booking.route.ts
│       ├── booking.controller.ts
│       ├── booking.service.ts
│       ├── booking.repository.ts
│       └── booking.interface.ts
├── utils/
│   ├── appError
│   └── customeTypes
├── app.ts
└── server.ts

.env
.env.example
.gitignore
package.json
tsconfig.json
tsup.config.ts
vercel.json
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/NafisUlAlam/Event-Booking
cd YOUR_PROJECT_DIRECTORY
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the root directory.

Use the following example as a reference:

```env
PORT=5000
DATABASE_URL=postgresql://postgres:password@localhost:5432/event_management

JWT_SECRET=your_super_secret_key
JWT_EXPIRES_IN=1d
```

Make sure the environment variable names match those used in your application configuration.

### 4. Set Up the Database

Create a PostgreSQL database:

```sql
CREATE DATABASE event_management;
```

Run your database schema or migration scripts to create the required tables:

- users
- events
- bookings

### 5. Start the Development Server

```bash
npm run dev
```

The API should now be available at:

```text
http://localhost:5000
```

## Environment Variables

| Variable         | Description                         |
| ---------------- | ----------------------------------- |
| `PORT`           | Server port                         |
| `DATABASE_URL`   | PostgreSQL connection string        |
| `JWT_SECRET`     | Secret used to sign and verify JWTs |
| `JWT_EXPIRES_IN` | JWT expiration duration             |

Never commit your actual `.env` file or expose your database credentials and JWT secret.

## API Documentation

**Base URL:**

```text
https://eventhive-sooty.vercel.app/
```

All request bodies should use JSON unless otherwise specified.

### Authentication

| Method | Endpoint              | Description           | Access |
| ------ | --------------------- | --------------------- | ------ |
| POST   | `/api/v1/auth/signup` | Register a new user   | Public |
| POST   | `/api/v1/auth/login`  | Login and receive JWT | Public |

### Events

| Method | Endpoint                                               | Description                                                 | Access                          |
| ------ | ------------------------------------------------------ | ----------------------------------------------------------- | ------------------------------- |
| POST   | `/api/v1/events`                                       | Create a new event                                          | Organizer                       |
| GET    | `/api/v1/events` or `/api/v1/events?search=TypeScript` | Get all events or get matched events based on search params | Public                          |
| GET    | `/api/v1/events/:id`                                   | Get a single event by its id                                | Public                          |
| PATCH  | `/api/v1/events/:id`                                   | Update an event based on its id                             | organizer who created the event |
| DELETE | `/api/v1/events/:id`                                   | Delete an event based on its id                             | organizer who created the event |

### Bookings

| Method | Endpoint                      | Description                     | Access                                                             |
| ------ | ----------------------------- | ------------------------------- | ------------------------------------------------------------------ |
| POST   | `/api/v1/bookings`            | Book tickets for an event       | any authenticated user(except the organizer who created the event) |
| GET    | `/api/v1/bookings`            | Listings the bookings of a user | any authenticated user                                             |
| PATCH  | `/api/v1/bookings/:id/cancel` | Cancels a booking for the user  | any authenticated user                                             |

---

## Authentication

Protected endpoints require a JWT access token.

Include the token in the request header: `Authorization: Bearer <JWT_TOKEN>` or `Authorization: <JWT_TOKEN>`

```http
Authorization: Bearer YOUR_ACCESS_TOKEN
```

### User Roles

| Role        | Permissions                    |
| ----------- | ------------------------------ |
| `organizer` | Create and manage events       |
| `attendee`  | Browse events and book tickets |

### HTTP Status Codes

| Status Code | Description                   |
| ----------- | ----------------------------- |
| 200         | OK                            |
| 201         | Resource created successfully |
| 400         | Bad Request                   |
| 401         | Unauthorized                  |
| 403         | Forbidden                     |
| 404         | Resource not found            |
| 409         | Conflict                      |
| 500         | Internal Server Error         |

## Error Response Format

The API uses centralized error handling to maintain consistent error responses.

Example:

```json
{
  "success": false,
  "message": "Event not found"
}
```

## Security

- JWT-based authentication
- Role-based authorization
- Password hashing
- Parameterized SQL queries to prevent SQL injection
- Environment variables for sensitive configuration
- Centralized error handling

## License

This project is licensed under the MIT License.
