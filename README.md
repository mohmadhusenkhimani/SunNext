# SunNext – Solar Energy Management Platform

## Project Overview

SunNext is a solar energy management platform developed using the MERN Stack. It aims to help customers explore solar energy solutions and manage their service enquiries.

The platform focuses on solar panels, battery systems, smart air-conditioning, heat-pump hot water and LED lighting.

## Technology Stack

### Frontend

- React.js
- JavaScript (ES6+)
- HTML5 and CSS3
- Bootstrap
- React Router DOM
- Axios

### Backend

- Node.js
- Express.js
- REST API

### Database

- MongoDB
- Mongoose

### Development Tools

- Visual Studio Code
- Git and GitHub
- Vite
- npm

## Project Structure

```text
SunNext/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── middleware/
│   │   └── errorHandler.js
│   ├── routes/
│   │   └── healthRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── web/
│   ├── public-website/
│   │   ├── public/
│   │   └── src/
│   │       ├── components/
│   │       ├── pages/
│   │       ├── routes/
│   │       │   └── LoginGuard.jsx
│   │       ├── services/
│   │       │   ├── api.js
│   │       │   └── jwt.js
│   │       ├── App.jsx
│   │       ├── index.css
│   │       └── main.jsx
│   │
│   └── shared-ui/
│       └── src/
│           ├── components/
│           │   ├── Button.jsx
│           │   ├── Dialog.jsx
│           │   ├── Footer.jsx
│           │   ├── Header.jsx
│           │   ├── Input.jsx
│           │   └── Table.jsx
│           └── index.js
│
├── .gitignore
└── README.md
```

## Implemented Features

- React frontend setup using Vite.
- Reusable shared UI components.
- Header and Footer components.
- Button, Input, Table and Dialog components.
- Axios API service with request and response interceptors.
- Basic JWT token management service.
- Login route protection using LoginGuard.
- Express backend setup.
- MongoDB database connection using Mongoose.
- Centralized error-handling middleware.
- Backend health-check API.

## API Endpoint

**GET /api/health**

Local URL:

```text
http://localhost:5001/api/health
```

This endpoint checks the backend server and reports the MongoDB connection status.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/mohmadhusenkhimani/SunNext
cd SunNext
```

### 2. Start the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the server folder:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/sunnext
NODE_ENV=development
```

Start the backend:

```bash
npm run dev
```

### 3. Start the Frontend

Open another terminal:

```bash
cd web/public-website
npm install
npm run dev
```

Open the frontend in your browser at:

```text
http://localhost:5174/
```

## Testing

- Backend health-check API tested successfully.
- MongoDB connection verified.
- Frontend successfully communicates with the backend.
- Frontend production build completed successfully.
- Backend starts successfully.

## Current Development Status

Week 2 – Task 1: Folder Structure and Common Files

**Status:** Completed

The initial frontend and backend structure, shared components, API services, database connection and health-check endpoint have been implemented and tested.
