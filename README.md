# ☀️ SunNext – Solar Energy Management Platform

## 🌍 Project Overview

SunNext is a modern solar energy management platform developed using the **MERN Stack** for SK Energy. The platform helps homeowners and small businesses in Victoria, Australia, explore energy-efficient solutions, understand government rebates and submit service enquiries online.

The platform provides information about solar panels, solar batteries, smart air-conditioning, heat-pump hot water systems and LED lighting. It also includes an enquiry management system with secure admin authentication.

🎯 **Project Goal:** Make solar energy services, rebate information and customer enquiry management easier through a single digital platform.

## 🛠️ Technology Stack

### 🎨 Frontend
- ⚛️ React.js
- 🟨 JavaScript (ES6+)
- 🧱 HTML5 and CSS3
- 🎨 Bootstrap
- 🧭 React Router DOM
- 🔗 Axios

### ⚙️ Backend
- 🟢 Node.js
- 🚀 Express.js
- 🔌 RESTful APIs
- 🔐 JWT Authentication
- 🔒 bcryptjs for password hashing

### 🗄️ Database
- 🍃 MongoDB
- 📦 Mongoose

### 💻 Development Tools
- 🖥️ Visual Studio Code
- 🐙 Git and GitHub
- ⚡ Vite
- 📦 npm
- 📮 Postman

## 📁 Project Structure

```text
SunNext/
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── authController.js
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Admin.js
│   │   └── Enquiry.js
│   ├── routes/
│   │   ├── adminRoutes.js
│   │   ├── authRoutes.js
│   │   ├── healthRoutes.js
│   │   └── publicRoutes.js
│   ├── scripts/
│   │   └── createAdmin.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
│
├── web/
│   ├── public-website/
│   │   ├── public/
│   │   ├── src/
│   │   │   ├── admin/
│   │   │   │   ├── AdminDashboard.jsx
│   │   │   │   └── AdminLayout.jsx
│   │   │   ├── pages/
│   │   │   │   ├── Services.jsx
│   │   │   │   ├── SolarPanels.jsx
│   │   │   │   ├── SolarBatteries.jsx
│   │   │   │   ├── SmartAirConditioning.jsx
│   │   │   │   ├── HotWater.jsx
│   │   │   │   ├── LEDLighting.jsx
│   │   │   │   ├── Rebates.jsx
│   │   │   │   ├── CheckEligibility.jsx
│   │   │   │   └── Login.jsx
│   │   │   ├── routes/
│   │   │   │   └── LoginGuard.jsx
│   │   │   ├── services/
│   │   │   │   ├── api.js
│   │   │   │   └── jwt.js
│   │   │   ├── App.jsx
│   │   │   ├── index.css
│   │   │   └── main.jsx
│   │   ├── .env.example
│   │   └── package.json
│   │
│   └── shared-ui/
│       ├── src/
│       │   ├── components/
│       │   │   ├── Button.jsx
│       │   │   ├── Dialog.jsx
│       │   │   ├── Footer.jsx
│       │   │   ├── Header.jsx
│       │   │   ├── Input.jsx
│       │   │   └── Table.jsx
│       │   └── index.js
│       └── package.json
│
├── .gitignore
└── README.md
```

## ✨ Implemented Features

### 🏠 Public Website
- ⚛️ React frontend setup using Vite.
- 🧭 Navigation using React Router DOM.
- 🧩 Reusable shared UI components.
- 🧱 Responsive Header and Footer.
- 🎨 Button, Input, Table and Dialog components.
- ☀️ Solar Panels service page.
- 🔋 Solar Batteries service page.
- ❄️ Smart Air-Conditioning service page.
- 🚿 Hot Water service page.
- 💡 LED Lighting service page.
- 🎁 Rebates and Eligibility information page.
- 📝 Check Eligibility enquiry page.

### 🔌 API Integration
- Axios API service configuration.
- Request and response interceptors.
- JWT token attachment to protected requests.
- Automatic handling of expired authentication tokens.

### 🔐 Admin Authentication
- Admin login functionality.
- Secure password hashing using bcryptjs.
- JWT-based authentication and authorization.
- Protected admin routes.
- Token validation using the current-admin API.
- Admin logout functionality.

### 📊 Admin Dashboard
- 📥 View customer enquiries.
- 📈 Dashboard statistics.
- 🔎 Search enquiries by customer information.
- 🏷️ Filter enquiries by status and service.
- ✏️ Edit customer enquiry details.
- 🔄 Update enquiry status.
- 🗑️ Delete enquiries.
- 👁️ View complete enquiry details.
- 📄 Pagination.
- 📊 Export filtered enquiries to CSV.

### ⚙️ Backend Development
- Express backend setup.
- MongoDB database connection using Mongoose.
- Centralized error-handling middleware.
- Admin and enquiry database models.
- Public and protected API routes.
- Environment variable configuration.

## 🔗 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/health` | Check server and database status |
| GET | `/api/public/pages` | Retrieve public page information |
| POST | `/api/public/enquiries` | Submit a customer enquiry |
| POST | `/api/auth/login` | Admin login |
| GET | `/api/auth/me` | Retrieve authenticated admin details |
| GET | `/api/admin/enquiries` | Retrieve all enquiries |
| GET | `/api/admin/enquiries/:id` | Retrieve one enquiry |
| PUT | `/api/admin/enquiries/:id` | Edit enquiry information |
| PATCH | `/api/admin/enquiries/:id/status` | Update enquiry status |
| DELETE | `/api/admin/enquiries/:id` | Delete an enquiry |

🔒 Admin API endpoints require valid JWT authentication.

### 🩺 Health Check API

**GET `/api/health`**

Local URL:

```text
http://localhost:5001/api/health
```

This endpoint checks whether the backend server is running and reports the MongoDB connection status.

## 🚀 Installation and Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/mohmadhusenkhimani/SunNext.git
cd SunNext
```

### 2️⃣ Start the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/sunnext
NODE_ENV=development
JWT_SECRET=your_secure_random_secret
ADMIN_NAME=your_admin_name
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_secure_admin_password
```

⚠️ Never upload your actual `.env` file or share your private credentials.

Create the initial admin account using the configured environment variables:

```bash
node scripts/createAdmin.js
```

Start the backend:

```bash
npm run dev
```

Backend runs at:

```text
http://localhost:5001
```

### 3️⃣ Start the Frontend

Open another terminal:

```bash
cd web/public-website
npm install
npm run dev
```

Open the website in your browser at the local URL displayed by Vite.

The API base URL defaults to:

```text
http://localhost:5001/api
```

## 🧪 Testing and Verification

The following checks have been performed:

- ✅ Backend health-check API tested successfully.
- ✅ MongoDB connection verified.
- ✅ Public pages API tested.
- ✅ Customer enquiry API implemented.
- ✅ Admin login API tested successfully.
- ✅ Protected admin API access verified.
- ✅ Admin dashboard and enquiry management tested.
- ✅ Frontend production build completed successfully.
- ✅ Backend dependencies audited with zero reported vulnerabilities.

## 📌 Development Progress

| Development Task | Status |
|---|---|
| Week 1 – Folder Structure and Common Files | ✅ Completed |
| Week 2 – Services and Rebates | ✅ Implemented |
| Week 3 – Submitted GitHub updates | ✅ Pushed to `develop` |

## 🔮 Future Development

The broader SunNext platform may be extended with:

- 📸 Customer photo uploads.
- 🧮 More complete rebate eligibility assessment.
- 💰 Simple quotation generation.
- 📅 Online job booking.
- 🚚 Customer job-status tracking.
- 🔔 Automated customer reminders.
- 🧾 Digital receipts.
- 📱 Further responsive and mobile-friendly improvements.

## 🐙 GitHub Repository

**Repository:** [Mohmadhusen Khimani / SunNext](https://github.com/mohmadhusenkhimani/SunNext)

**Development Branch:** [develop](https://github.com/mohmadhusenkhimani/SunNext/tree/develop)

---

### 👨‍💻 Developed By

**Mohmadhusen Khimani**

💻 MERN Stack Developer | React.js | Node.js | Express.js | MongoDB

🌐 Portfolio: https://mohmadhusenkhimani.vercel.app

🐙 GitHub: https://github.com/mohmadhusenkhimani

💼 LinkedIn: https://www.linkedin.com/in/mohmadhusenkhimani/

---

⭐ **SunNext – Making Smart and Sustainable Energy Solutions More Accessible.** ☀️🌱
