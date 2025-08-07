# User CRUD App

A full-stack user management system with Angular 19 frontend and Express.js + MongoDB backend. Supports CRUD operations, Material UI, and robust validation.

---

## Features
- List users in a paginated, responsive table
- View user details
- Add, edit, and delete users
- Form validation (name, email, age)
- Duplicate email check
- Error handling with user feedback
- Responsive Material Design

---

## Tech Stack
- **Frontend:** Angular 19, Angular Material, RxJS
- **Backend:** Express.js, MongoDB (Mongoose)
- **Mock Backend (optional):** JSON Server

---

## Setup

### 1. Clone & Install
```bash
# Frontend
npm install

# Backend
cd backend
npm install
```

### 2. MongoDB
- Use MongoDB Atlas or local MongoDB
- Update connection string in `backend/server.js` if needed

### 3. (Optional) JSON Server
```bash
npm install -g json-server
```

---

## Running

### Option 1: Real Backend (Express + MongoDB)
```bash
# Start backend
cd backend
node server.js
# Start frontend (in project root)
npm start
```
- Backend: http://localhost:3000
- Frontend: http://localhost:4200

### Option 2: Mock Backend (JSON Server)
```bash
npm run server   # Starts JSON Server on :3000
npm start        # Starts Angular on :4200
```

### Option 3: Both (concurrently)
```bash
npm run dev
```

---

## API Endpoints
- `GET    /users?page=1&limit=5`  — List users (paginated)
- `GET    /users/:id`              — Get user by ID
- `POST   /users`                  — Create user
- `PUT    /users/:id`              — Update user
- `DELETE /users/:id`              — Delete user

---

## Validation & Error Handling
- **Name:** Required, min 2 chars
- **Email:** Required, valid, unique
- **Age:** Optional, 1–120
- **404:** User not found
- **409:** Email exists
- **400:** Invalid data
- **Network:** Connection issues
- All errors shown via snackbar

---

## Project Structure
```
user-crud-app/
├── backend/
│   ├── server.js
│   └── package.json
├── src/
│   ├── app/
│   │   ├── components/
│   │   │   ├── user-list/
│   │   │   ├── user-detail/
│   │   │   ├── user-form/
│   │   │   └── confirm-dialog/
│   │   ├── models/
│   │   ├── services/
│   │   ├── app.component.*
│   │   ├── app.config.ts
│   │   └── app.routes.ts
│   ├── styles.css
│   └── main.ts
├── package.json
└── README.md
```

---

## Troubleshooting
- **Port 3000 in use:** Change port in backend or mock server, update API URL in `user.service.ts`
- **CORS issues:** Backend sets CORS headers; check config if issues persist
- **Material not loading:** Ensure theme in `styles.css` and Material modules imported
- **MongoDB errors:** Check connection string in `backend/server.js`

---

