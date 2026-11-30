# User Authentication API

A secure RESTful authentication API developed using Node.js, Express.js and MongoDB.

## Features

- User Registration
- Secure Password Hashing using bcryptjs
- User Login Authentication
- JWT Token Generation
- JWT Authentication Middleware
- Protected User Profile Endpoint
- Input Validation
- Unauthorized Access Handling

## Tech Stack

- Node.js
- Express.js
- MongoDB
- Mongoose
- bcryptjs
- JSON Web Token (JWT)
- dotenv

## Project Structure

```text
Task-2-User-Authentication-API/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate a user |
| GET | `/api/auth/profile` | Access protected user profile |

## Security

- Passwords are stored as bcrypt hashes.
- JWT is used for authentication.
- Protected routes require valid authentication tokens.
- Sensitive environment variables are excluded from version control.
- Passwords are never included in profile responses.

## Testing

All API endpoints were tested successfully using Postman, including registration, login, protected profile access and unauthorized access handling.

## Project Objective

To implement secure backend authentication and understand REST API development, password hashing, JWT authentication and middleware-based route protection.

---

**Developed as part of Week 2 – Backend Development.**