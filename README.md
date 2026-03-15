# User API

## 🚀 Overview

Simple REST API to manage users built with **ExpressJS** and **SQLite**.  
Provides endpoints to **create, read, update, and delete users** with authentication via a header.

## Project structure

controllers/ -> Business logic  
routes/ -> API endpoints  
middleware/ -> Authentication middleware  
database/ -> SQLite initialization  
utils/ -> Validation functions

---

## 💾 Installation

```bash
npm install
```

## 🔧 Environment Variables

Create a .env file based on .env.example.
The .env file is ignored by git for security reasons.

Example .env:

```bash
PORT=3000
API_PASSWORD=yourpassword
```

## ▶️ Run Project

```bash
node server.js
```

## 🛡️ Authentication

All requests must include header:

```bash
x-api-password: yourpassword
```

If the password is missing or incorrect, the API returns:

```bash
{
"success": false,
"error": "Invalid password"
}
```

## 📦 Endpoints

✨ Create User

POST /api/users

Body (JSON):

```bash
{
"name": "Carlos",
"mail": "carlos@example.com",
"phone": "666123456"
}
```

Success Response (201):

```bash
{
"success": true,
"data": {
"id": 1,
"name": "Carlos",
"mail": "carlos@example.com",
"phone": "666123456"
}
```

Error Response (400 - invalid data):

```bash
{
"success": false,
"error": "Invalid email"
}
```

✨ Get Users

GET /api/users

Success Response (200):

```bash
{
"success": true,
"data": [
{
"id": 1,
"name": "Carlos",
"mail": "carlos@example.com",
"phone": "666123456"
}
]
}
```

✨ Update User

PUT /api/users/:id

Body (JSON): same as create user

Success Response (200):

```bash
{
"success": true,
"message": "User updated"
}
```

Error Response (404 - user not found):

```bash
{
"success": false,
"error": "User not found"
}
```

✨ Delete User

DELETE /api/users/:id

Success Response (200):

```bash
{
"success": true,
"message": "User deleted"
}
```

Error Response (404 - user not found):

```bash
{
"success": false,
"error": "User not found"
}
```

## 🧪 Testing with Postman

You can test the API endpoints in Postman:

Set the Header

Key: x-api-password

Value: yourpassword

Create a User

Method: POST

URL: <http://localhost:3000/api/users>

Body (JSON):

```bash
{
"name": "Carlos",
"mail": "carlos@example.com",
"phone": "666123456"
}
```

Get Users

Method: GET

URL: <http://localhost:3000/api/users>

Update a User

Method: PUT

URL: <http://localhost:3000/api/users/1>

Body (JSON): same as create

Delete a User

Method: DELETE

URL: http://localhost:3000/api/users/1

✅ All requests must include the header x-api-password.

## 📝 Notes

All responses follow the structure: { success: true/false, data?, error? }

Password and port are configurable via .env

Database (database.sqlite) is created automatically if it does not exist

.env and database.sqlite are ignored by Git (.gitignore) for security
