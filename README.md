# Backend Movie App 🎬

Backend API sederhana menggunakan Node.js, Express, MySQL, JWT Authentication, dan Multer Upload.

## Features

- Register user
- Login user
- JWT Authentication
- Protected Route
- Get all movies
- Filter movies
- Search movies
- Sorting movies
- Upload image

---

# Tech Stack

- Node.js
- Express.js
- MySQL
- JWT
- Bcrypt
- Multer

---

# Installation

## Clone repository

```bash
git clone https://github.com/USERNAME/backend-movie.git
```

## Install dependencies

```bash
npm install
```

## Jalankan server

```bash
node src/server.js
```

---

# Environment Variables

Buat file `.env`

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=root123
DB_NAME=chill_db
DB_PORT=3306

PORT=3000

JWT_SECRET=rahasia
```

---

# API Endpoints

## Register

```http
POST /register
```

Body:

```json
{
  "fullname": "Riham",
  "username": "riham",
  "email": "riham@gmail.com",
  "password": "123456"
}
```

---

## Login

```http
POST /login
```

Body:

```json
{
  "email": "riham@gmail.com",
  "password": "123456"
}
```

---

## Get Movies

```http
GET /movies
```

---

## Filter Movies

```http
GET /movies?genre=Action
```

---

## Search Movies

```http
GET /movies?search=Avengers
```

---

## Sort Movies

```http
GET /movies?sortBy=rating&order=desc
```

---

## Upload Image

```http
POST /upload
```

Body → form-data

| KEY | TYPE |
|---|---|
| file | File |

---

# Author

Rihamam Danantara