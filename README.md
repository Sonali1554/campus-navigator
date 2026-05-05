# 🚀 Campus Navigator (VIT Bhopal)

An interactive **Campus Navigation System** built using **React, Leaflet, Node.js, and MongoDB** that helps users search buildings, view locations, and navigate efficiently inside campus.

---



## 📌 Features

- 🗺️ Interactive campus map using Leaflet
- 🔍 Search buildings with smart matching
- 🎯 Category filters (Hostel, Academic, Library, etc.)
- 📍 Real-time markers for all campus locations
- 🧭 Route navigation between two buildings
- 🧑‍💼 Admin panel to add/delete buildings
- 🔐 Admin login authentication

---

## 🏗️ Tech Stack

### Frontend
- React (Vite)
- Leaflet + React-Leaflet
- JavaScript

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)

### Deployment
- Frontend → GitHub Pages / Netlify / Vercel
- Backend → Render

---

## 📂 Project Structure

Campus_Navigator/
│
├── frontend/ # React App
│ ├── src/
│ └── package.json
│
├── backend/ # Node.js Server
│ ├── routes/
│ ├── models/
│ └── server.js
│
└── README.md


---

## ⚙️ Installation & Setup

### 1️⃣ Clone Repository
```bash
git clone https://github.com/Sonali1554/campus-navigator.git
cd campus-navigator

🧪 API Endpoints
POIs
GET /api/pois → Get all locations
POST /api/pois → Add new location
PUT /api/pois/:id → Update location
DELETE /api/pois/:id → Delete location
Auth
POST /api/auth/login → Admin login
