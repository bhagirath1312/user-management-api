# User Management API

This project is a simple Node.js user management API created for an assignment review. It includes CRUD endpoints, request validation, and middleware for logging and authentication.

## Features

- `GET /users` to list all users
- `GET /users/:id` to get one user by ID
- `POST /users` to create a new user
- `PUT /users/:id` to update an existing user
- `DELETE /users/:id` to delete a user
- Validation for `name`, `email`, and `role`
- Logging middleware that records every request
- Authentication middleware using the `x-api-key` header

## Assignment Checklist

- Git repository initialized for the project
- CRUD endpoints implemented for user management
- Validation added to accept only valid user data
- Middleware implemented for logging and authentication
- Copilot debugging work documented below

## Copilot Debugging Notes

During development, Copilot was used to help identify and correct common API issues such as:

- invalid JSON request body handling
- missing route checks that should return `404`
- validation edge cases for email and role values
- consistent status code handling for create, update, and delete operations

## Run the API

```bash
npm start
```

The server runs on `http://localhost:3000`.

Include this header in requests:

```text
x-api-key: copilot-demo-key
```

## Example Request

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -H "x-api-key: copilot-demo-key" \
  -d '{"name":"Chris Lee","email":"chris@example.com","role":"user"}'
```

## GitHub Submission

To finish the assignment submission:

1. Create a new public GitHub repository.
2. Push this project to that repository.
3. Submit the repository URL for review.
