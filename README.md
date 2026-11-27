# Seamfix NextGen Week 13 – User API

A simple NestJS API for managing users. Users are stored in memory, so the 5 sample users are restored and any users you create are lost each time the server restarts.

## Getting started

```bash
npm install
npm run start:dev
```

The server runs on `http://localhost:3000`.

## User fields

| Field         | Type   | Rules                              |
| ------------- | ------ | ---------------------------------- |
| `userId`      | string | Required, digits only (e.g. `"6"`) |
| `userName`    | string | Required                           |
| `dateOfBirth` | string | Required, format `DD-MM-YYYY`      |
| `email`       | string | Required, valid email              |

## Endpoints

### Get all users

```
GET /users
```

Returns an array of all users.

### Get a user by date of birth

```
GET /users?dob=24-06-2026
```

Returns the user with that date of birth, or `404` if none is found.

### Get a user by ID

```
GET /users/:userId
```

Example: `GET /users/2`. Returns the user, or `404` if none is found.

### Create a user

```
POST /users
Content-Type: application/json
```

```json
{
  "userId": "6",
  "userName": "Ada",
  "dateOfBirth": "01-01-2000",
  "email": "ada@example.com"
}
```

Response:

```json
{
  "message": "User created successfully",
  "data": {
    "userId": "6",
    "userName": "Ada",
    "dateOfBirth": "01-01-2000",
    "email": "ada@example.com"
  }
}
```

## Validation

The request body for `POST /users` is validated with `class-validator`. If any field is invalid, the API returns `400 Bad Request` with a list of errors:

```json
{
  "message": [
    "userId must be a number string",
    "dateOfBirth must be in DD-MM-YYYY format"
  ],
  "error": "Bad Request",
  "statusCode": 400
}
```

Fields that are not part of the user (e.g. `"isAdmin": true`) are dropped.
