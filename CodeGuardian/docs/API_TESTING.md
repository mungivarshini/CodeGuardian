# API testing quick guide

Use Postman or another HTTP client. Start the server and use `http://localhost:5000`.

## 1. Health
`GET /api/health`

## 2. Register
`POST /api/auth/register`
```json
{ "name": "Demo User", "email": "demo@example.com", "password": "StrongPass123" }
```
Copy the returned `token`.

## 3. Analyze code
`POST /api/reviews` with header `Authorization: Bearer <token>`
```json
{
  "title": "Sample review",
  "language": "javascript",
  "code": "var count = 1; if (count == 1) debugger;"
}
```

## 4. History and details
- `GET /api/reviews`
- `GET /api/reviews/<review-id>`

## 5. Delete
`DELETE /api/reviews/<review-id>`

The API only returns reviews belonging to the authenticated user.
