# Mini Project – Notes App API

## Overview
A secure RESTful Notes API built using Node.js, Express.js and MongoDB. It allows authenticated users to create, view, update and delete their personal notes.

## Features
- User registration and login
- Password hashing using bcrypt
- JWT-based authentication
- Create, read, update and delete notes
- User-specific note management
- Protected API routes
- MongoDB database integration

## Tech Stack
- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Postman

## Project Structure
```text
Mini-Project-Notes-App/
├── config/
├── controllers/
├── middleware/
├── models/
├── routes/
├── .env
├── .gitignore
├── package.json
├── package-lock.json
├── server.js
└── README.md
```

## API Endpoints

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |

### Notes

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/notes | Create note |
| GET | /api/notes | Get all notes |
| GET | /api/notes/:id | Get a single note |
| PUT | /api/notes/:id | Update note |
| DELETE | /api/notes/:id | Delete note |

All Notes endpoints require JWT authentication.

## Security
- Passwords are securely hashed.
- JWT authentication protects private routes.
- Users can access only their own notes.
- Environment variables store sensitive configuration.

## Testing
All API endpoints were tested successfully using Postman.

## Objective
To develop a secure REST API with authentication and complete CRUD functionality using the MERN backend technologies.
